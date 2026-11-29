import { GithubConnect } from '../../../client/provider/github'

export type GithubContributorEmail = {
  email: string
  source: 'profile' | 'commit'
}

const NOREPLY_EMAIL = /@users\.noreply\.github\.com$/i

const isReachableEmail = (email: unknown): email is string =>
  typeof email === 'string' && email.includes('@') && !NOREPLY_EMAIL.test(email)

/**
 * Best-effort lookup of an email for a GitHub user who is not on Gitpay, so we can
 * tell them about a bounty for their merged PR:
 * 1. the public email on their GitHub profile
 * 2. the author email on their commits in the merged PR
 * GitHub "noreply" addresses are ignored. Never throws; returns null when unreachable.
 *
 * @param login GitHub login of the PR author
 * @param pr GitHub issue-shaped PR (from the issue timeline); `pull_request.url` is the PR API url
 */
export const getGithubContributorEmail = async (
  login: string | null | undefined,
  pr: any
): Promise<GithubContributorEmail | null> => {
  if (!login) return null

  try {
    const profile = await GithubConnect({
      uri: `https://api.github.com/users/${encodeURIComponent(login)}`
    })
    if (isReachableEmail(profile?.email)) {
      return { email: profile.email, source: 'profile' }
    }
  } catch (err: any) {
    console.error(`getGithubContributorEmail: profile lookup failed for ${login}:`, err?.message)
  }

  const prApiUrl = pr?.pull_request?.url
  if (!prApiUrl) return null

  try {
    const commits = await GithubConnect({ uri: `${prApiUrl}/commits` })
    const authored = (Array.isArray(commits) ? commits : []).filter(
      (commit: any) => commit?.author?.login?.toLowerCase() === login.toLowerCase()
    )
    const email = authored
      .map((commit: any) => commit?.commit?.author?.email)
      .find((candidate: unknown) => isReachableEmail(candidate))
    if (email) {
      return { email, source: 'commit' }
    }
  } catch (err: any) {
    console.error(`getGithubContributorEmail: commits lookup failed for ${login}:`, err?.message)
  }

  return null
}
