/**
 * Checks that a URL points to a single issue, mirroring the API's
 * parseAndValidateIssueUrl (src/utils/issue/parse-and-validate-issue-url.ts).
 *
 * - `invalid`: not a GitHub/Bitbucket link at all
 * - `not_an_issue`: a GitHub/Bitbucket link, but not to an issue (e.g. a repository)
 * - `null`: looks like https://github.com/owner/repo/issues/123
 */
export type IssueUrlProblem = 'invalid' | 'not_an_issue' | null

const HOSTS: Record<string, string[]> = {
  github: ['github.com', 'www.github.com'],
  bitbucket: ['bitbucket.org', 'www.bitbucket.org']
}

export const getIssueUrlProblem = (rawUrl: string, provider?: string): IssueUrlProblem => {
  let parsed: URL
  try {
    parsed = new URL(String(rawUrl || '').trim())
  } catch {
    return 'invalid'
  }

  const host = parsed.hostname.toLowerCase()
  const allowedHosts =
    provider && HOSTS[provider] ? HOSTS[provider] : [...HOSTS.github, ...HOSTS.bitbucket]
  if (!allowedHosts.includes(host)) return 'invalid'

  const segments = parsed.pathname.split('/').filter(Boolean)
  if (segments.length < 4 || segments[2] !== 'issues' || !/^[0-9]+$/.test(segments[3])) {
    return 'not_an_issue'
  }

  return null
}

/**
 * Whether a GitHub issue can be read without signing in to GitHub.
 * - `true`: public issue, import it normally (no GitHub sign-in needed)
 * - `false`: GitHub says not found, so it is in a private repo (or doesn't exist)
 * - `null`: couldn't tell (rate limit, network), keep the GitHub sign-in flow
 */
export const isPublicGithubIssue = async (
  rawUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<boolean | null> => {
  try {
    const [owner, repo, , number] = new URL(String(rawUrl).trim()).pathname
      .split('/')
      .filter(Boolean)
    const response = await fetchImpl(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo
      )}/issues/${encodeURIComponent(number)}`,
      { headers: { Accept: 'application/vnd.github+json' } }
    )
    if (response.ok) return true
    if (response.status === 404) return false
    return null
  } catch {
    return null
  }
}

/**
 * Decides how to import an issue marked private:
 * - a public GitHub issue (or a Bitbucket one) is imported normally with `private: true`,
 *   so the funder doesn't have to sign in to GitHub and grant repository access;
 * - a GitHub issue we can't read without signing in goes through the private-repo flow.
 */
export const needsGithubAccessToImport = async (
  rawUrl: string,
  provider: string,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> => {
  if (provider !== 'github') return false
  return (await isPublicGithubIssue(rawUrl, fetchImpl)) !== true
}
