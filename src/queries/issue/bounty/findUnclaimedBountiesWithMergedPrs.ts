import { type Issue } from '../../../types/issue'
import { findUnclaimedBounties } from './findUnclaimedBounties'
import { findIssueLinkedPullRequest } from '../../issue/pull-request/findIssueLinkedPullRequest'
import { findUsersByProvider } from '../../user/findUsersByProvider'

export interface UnclaimedBountyWithMergedPrs {
  issue: any
  /** Linked PRs (GitHub issue-shaped objects) with `pull_request.merged_at` set */
  mergedPrs: any[]
  /**
   * Gitpay users matching any merged-PR author (deduplicated).
   * Empty means the contributor is not on Gitpay yet.
   */
  gitpayUsers: any[]
}

/**
 * One entry per funded, unclaimed bounty that has at least one merged linked PR,
 * whether or not the PR author is on Gitpay.
 */
export const findUnclaimedBountiesWithMergedPrs = async (): Promise<
  UnclaimedBountyWithMergedPrs[]
> => {
  const unclaimedBounties = await findUnclaimedBounties()

  const results = await Promise.all(
    unclaimedBounties.map(async (issue: Issue): Promise<UnclaimedBountyWithMergedPrs | null> => {
      try {
        const linkedPrs = await findIssueLinkedPullRequest(issue.id)
        const mergedPrs = linkedPrs.filter((pr: any) => pr?.pull_request?.merged_at != null)
        if (mergedPrs.length === 0) {
          return null
        }

        const usersPerPr = await Promise.all(
          mergedPrs.map(async (pr: any) => {
            const usersOnGitpay = await findUsersByProvider({
              provider: 'github',
              provider_id: String(pr?.user?.id),
              provider_username: pr?.user?.login,
              provider_email: pr?.user?.email
            })
            return (usersOnGitpay ?? []).filter((u: any) => u?.id)
          })
        )

        const seen = new Set<number>()
        const gitpayUsers = usersPerPr.flat().filter((user: any) => {
          if (seen.has(user.id)) return false
          seen.add(user.id)
          return true
        })

        return { issue, mergedPrs, gitpayUsers }
      } catch (err) {
        console.error('Error processing issue', issue.id, err)
        return null
      }
    })
  )

  return results.filter(Boolean) as UnclaimedBountyWithMergedPrs[]
}
