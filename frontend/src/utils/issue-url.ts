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
