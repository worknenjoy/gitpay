import { inngest } from '../client'
import Models from '../../models'
import { findUnclaimedBountiesWithMergedPrs } from '../../queries/issue/bounty/findUnclaimedBountiesWithMergedPrs'
import {
  processUnclaimedBounty,
  summarizeUnclaimedBountyResults,
  type UnclaimedBountyResult
} from '../../services/issues/claims/unclaimedBountyService'

const models = Models as any

type StepTools = {
  run: (id: string, fn: () => Promise<any>) => Promise<any>
}

type Logger = {
  info: (...args: any[]) => void
}

/** Serializable candidate passed between steps (no emails or model instances). */
type UnclaimedBountyCandidate = {
  issueId: number
  gitpayUserIds: number[]
  mergedPrs: Array<{
    html_url?: string
    user?: { id?: number; login?: string }
    pull_request?: { html_url?: string; url?: string; merged_at?: string }
  }>
}

const toCandidate = ({ issue, mergedPrs, gitpayUsers }: any): UnclaimedBountyCandidate => ({
  issueId: issue.id,
  gitpayUserIds: gitpayUsers.map((u: any) => u.id),
  mergedPrs: mergedPrs.map((pr: any) => ({
    html_url: pr?.html_url,
    user: { id: pr?.user?.id, login: pr?.user?.login },
    pull_request: {
      html_url: pr?.pull_request?.html_url,
      url: pr?.pull_request?.url,
      merged_at: pr?.pull_request?.merged_at
    }
  }))
})

// Kept separate from the Inngest wrapper so it can be unit-tested with a fake `step`.
export const unclaimedBountiesHandler = async ({
  step,
  logger = console
}: {
  step: StepTools
  logger?: Logger
}) => {
  const candidates: UnclaimedBountyCandidate[] = await step.run('find-candidates', async () =>
    (await findUnclaimedBountiesWithMergedPrs()).map(toCandidate)
  )

  logger.info(`[unclaimed-bounties] ${candidates.length} unclaimed bounties with merged PRs`)

  const results: UnclaimedBountyResult[] = []
  for (const candidate of candidates) {
    // One step per issue: memoized, so an Inngest retry never re-sends an email
    const result = await step.run(`process-issue-${candidate.issueId}`, async () => {
      const issue = await models.Task.findByPk(candidate.issueId, { include: [models.User] })
      const gitpayUsers = candidate.gitpayUserIds.length
        ? await models.User.findAll({ where: { id: candidate.gitpayUserIds } })
        : []
      return processUnclaimedBounty({ issue, mergedPrs: candidate.mergedPrs, gitpayUsers })
    })
    results.push(result)
  }

  const counts = summarizeUnclaimedBountyResults(results)
  logger.info('[unclaimed-bounties] outcomes:', counts)

  return { processed: results.length, counts }
}

export const unclaimedBounties = inngest.createFunction(
  { id: 'unclaimed-bounties', retries: 3, concurrency: { limit: 1 } },
  [{ cron: 'TZ=UTC 0 9 1 * *' }, { event: 'bounties/unclaimed.requested' }],
  unclaimedBountiesHandler
)
