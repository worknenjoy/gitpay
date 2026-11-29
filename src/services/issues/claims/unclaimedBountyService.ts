import moment from 'moment'
import Models from '../../../models'
import {
  findUnclaimedBountiesWithMergedPrs,
  type UnclaimedBountyWithMergedPrs
} from '../../../queries/issue/bounty/findUnclaimedBountiesWithMergedPrs'
import { getGithubContributorEmail } from '../../../queries/provider/github/getGithubContributorEmail'
import ClaimMail from '../../../mail/templates/issue/claim'
import { incrementIssueClaimRetries } from '../../../mutations/issue/state/incrementIssueClaimRetries'
import { incrementIssueInviteRetries } from '../../../mutations/issue/state/incrementIssueInviteRetries'
import { refundUnclaimedBountyOrders } from './refundUnclaimedBountyOrders'

const models = Models as any

/** Notices sent per flow before the bounty can be refunded */
export const CLAIM_NOTICE_LIMIT = 3
/** Months after a flow's first notice before sponsors are refunded */
export const CLAIM_REFUND_AFTER_MONTHS = 3

/**
 * - `gitpay_user` (Flow A): a merged-PR author is on Gitpay → remind them to claim
 * - `not_on_gitpay` (Flow B): no author on Gitpay → invite the contributor, or the owner to invite them
 */
export type UnclaimedBountyFlow = 'gitpay_user' | 'not_on_gitpay'

export type UnclaimedBountyAction =
  | 'notified_claim'
  | 'invited_contributor'
  | 'notified_owner'
  | 'skipped_no_recipient'
  | 'waiting_refund_window'
  | 'refunded'
  | 'refund_failed'
  | 'notify_failed'

export interface UnclaimedBountyResult {
  issueId: number
  title?: string
  value?: number
  flow: UnclaimedBountyFlow
  action: UnclaimedBountyAction
  noticesBefore: number
  noticesAfter?: number
  /** GitHub logins of the merged-PR authors */
  prAuthors: string[]
  error?: string
}

/**
 * Refund window check. Runs are on a fixed day each month, so the run exactly 3 months
 * after the first notice must still qualify: allow one day of slack.
 */
export const isRefundWindowReached = (firstNotifiedAt: Date | string | null | undefined) =>
  !!firstNotifiedAt &&
  moment(firstNotifiedAt).isSameOrBefore(
    moment().subtract(CLAIM_REFUND_AFTER_MONTHS, 'months').add(1, 'day')
  )

const flowCounters = (issue: any, flow: UnclaimedBountyFlow) =>
  flow === 'gitpay_user'
    ? { notices: Number(issue.claim_retries ?? 0), firstNotifiedAt: issue.claim_first_notified_at }
    : {
        notices: Number(issue.invite_retries ?? 0),
        firstNotifiedAt: issue.invite_first_notified_at
      }

/** Flow A: remind each matching Gitpay user to claim (existing claim email). */
const sendClaimNotice = async (
  issue: any,
  mergedPrs: any[],
  gitpayUsers: any[]
): Promise<UnclaimedBountyAction> => {
  for (const user of gitpayUsers) {
    // ClaimMail skips users with notifications disabled; the notice still counts so the
    // bounty keeps moving towards the refund instead of getting stuck.
    const pr =
      mergedPrs.find(
        (p: any) => p?.user?.login?.toLowerCase() === user.provider_username?.toLowerCase()
      ) || mergedPrs[0]
    await ClaimMail.notifyUnclaimedBounties(user, issue, pr?.pull_request)
  }
  await incrementIssueClaimRetries(issue.id)
  return 'notified_claim'
}

/** Flow B: email the contributor directly when reachable, otherwise ask the owner to invite them. */
const sendInviteNotice = async (
  issue: any,
  mergedPrs: any[],
  notice: number
): Promise<UnclaimedBountyAction> => {
  const progress = { notice, limit: CLAIM_NOTICE_LIMIT }

  for (const pr of mergedPrs) {
    const login = pr?.user?.login
    const contact = await getGithubContributorEmail(login, pr)
    if (contact) {
      await ClaimMail.notifyContributorNotOnGitpay(
        { email: contact.email, username: login, name: login },
        issue,
        pr,
        progress
      )
      await incrementIssueInviteRetries(issue.id)
      return 'invited_contributor'
    }
  }

  const owner = issue.User ?? (issue.userId ? await models.User.findByPk(issue.userId) : null)
  const action: UnclaimedBountyAction =
    owner?.email && owner.receiveNotifications !== false ? 'notified_owner' : 'skipped_no_recipient'
  if (action === 'notified_owner') {
    await ClaimMail.notifyOwnerContributorNotOnGitpay(owner, issue, mergedPrs[0], progress)
  }
  // Counted even when nobody could be reached, so the bounty still reaches the refund.
  await incrementIssueInviteRetries(issue.id)
  return action
}

/**
 * Decide and run the next step for one unclaimed bounty:
 * notice (Flow A or B) while under the limit, then refund once the window has passed.
 */
export const processUnclaimedBounty = async ({
  issue: candidateIssue,
  mergedPrs,
  gitpayUsers
}: UnclaimedBountyWithMergedPrs): Promise<UnclaimedBountyResult> => {
  // Reload so counters are fresh (Inngest retries / manual re-runs)
  const issue =
    (await models.Task.findByPk(candidateIssue.id, { include: [models.User] })) ?? candidateIssue
  const flow: UnclaimedBountyFlow = gitpayUsers.length > 0 ? 'gitpay_user' : 'not_on_gitpay'
  const { notices, firstNotifiedAt } = flowCounters(issue, flow)

  const base = {
    issueId: issue.id,
    title: issue.title,
    value: Number(issue.value) || 0,
    flow,
    noticesBefore: notices,
    prAuthors: mergedPrs.map((pr: any) => pr?.user?.login).filter(Boolean)
  }

  if (notices >= CLAIM_NOTICE_LIMIT) {
    if (!isRefundWindowReached(firstNotifiedAt)) {
      return { ...base, action: 'waiting_refund_window' }
    }
    try {
      const refund = await refundUnclaimedBountyOrders(issue.id, {
        flow,
        notices,
        firstNotifiedAt,
        months: CLAIM_REFUND_AFTER_MONTHS
      })
      if (!refund.closed) {
        const failed = refund.orders.filter((o) => o.status === 'failed')
        return {
          ...base,
          action: 'refund_failed',
          error: failed.map((o) => `order ${o.orderId} (${o.provider}): ${o.reason}`).join('; ')
        }
      }
      return { ...base, action: 'refunded' }
    } catch (err: any) {
      console.error(`Failed to refund unclaimed bounty for issue ${issue.id}:`, err)
      return { ...base, action: 'refund_failed', error: err?.message || String(err) }
    }
  }

  try {
    const action =
      flow === 'gitpay_user'
        ? await sendClaimNotice(issue, mergedPrs, gitpayUsers)
        : await sendInviteNotice(issue, mergedPrs, notices + 1)
    return { ...base, action, noticesAfter: notices + 1 }
  } catch (err: any) {
    console.error(`Failed to notify unclaimed bounty for issue ${issue.id}:`, err)
    return { ...base, action: 'notify_failed', error: err?.message || String(err) }
  }
}

/** Process every unclaimed bounty with a merged PR (script and legacy cron entry point). */
export const runUnclaimedBounties = async (): Promise<UnclaimedBountyResult[]> => {
  const candidates = await findUnclaimedBountiesWithMergedPrs()
  const results: UnclaimedBountyResult[] = []
  for (const candidate of candidates) {
    results.push(await processUnclaimedBounty(candidate))
  }
  return results
}

export const summarizeUnclaimedBountyResults = (results: UnclaimedBountyResult[]) =>
  results.reduce((acc: Partial<Record<UnclaimedBountyAction, number>>, r) => {
    acc[r.action] = (acc[r.action] ?? 0) + 1
    return acc
  }, {})
