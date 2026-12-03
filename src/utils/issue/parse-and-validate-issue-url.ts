import url from 'url'

/**
 * Thrown when a URL is not a link to a single issue (for example a repository URL).
 * The task create endpoint maps it to a 400 so the UI can tell the user what to paste.
 */
/**
 * GitHub answered 404 to an unauthenticated read: the issue is in a private repo (or
 * doesn't exist). The UI then sends the user through the GitHub sign-in (private flow).
 */
export class GithubAccessRequiredError extends Error {
  readonly code = 'GITHUB_ACCESS_REQUIRED'

  constructor(message = 'GitHub access is needed to read this issue') {
    super(message)
    this.name = 'GithubAccessRequiredError'
  }
}

export class InvalidIssueUrlError extends Error {
  readonly code: 'not_an_issue_url' | 'invalid_issue_url'

  constructor(
    message: string,
    code: 'not_an_issue_url' | 'invalid_issue_url' = 'invalid_issue_url'
  ) {
    super(message)
    this.name = 'InvalidIssueUrlError'
    this.code = code
  }
}

export function parseAndValidateIssueUrl(
  rawUrl: string,
  provider: string
): { userOrCompany: string; projectName: string; issueId: string } {
  if (!rawUrl || typeof rawUrl !== 'string') {
    throw new InvalidIssueUrlError('Invalid repository URL')
  }

  const parsed = url.parse(rawUrl)
  const hostname = (parsed.hostname || '').toLowerCase()
  const path = parsed.pathname || parsed.path || ''

  // Only allow expected hosts for supported providers
  const isGithubHost = hostname === 'github.com' || hostname === 'www.github.com'
  const isBitbucketHost = hostname === 'bitbucket.org' || hostname === 'www.bitbucket.org'

  if (provider === 'github' && !isGithubHost) {
    throw new InvalidIssueUrlError('URL host is not allowed for GitHub provider')
  }
  if (provider === 'bitbucket' && !isBitbucketHost) {
    throw new InvalidIssueUrlError('URL host is not allowed for Bitbucket provider')
  }

  // Basic path validation: /owner/repo/issues/number
  const segments = path.split('/').filter(Boolean) // removes empty segments
  if (segments.length < 4 || segments[2] !== 'issues') {
    throw new InvalidIssueUrlError(
      'Repository URL does not match expected issue pattern',
      'not_an_issue_url'
    )
  }

  const userOrCompany = segments[0]
  const projectName = segments[1]
  const issueId = segments[3]

  // Disallow path traversal-like segments and ensure basic integrity
  if (!userOrCompany || !projectName || !issueId) {
    throw new InvalidIssueUrlError('Repository URL is missing required components')
  }
  if (userOrCompany === '..' || projectName === '..' || issueId === '..') {
    throw new InvalidIssueUrlError('Repository URL contains invalid path segments')
  }
  if (!/^[0-9]+$/.test(issueId)) {
    throw new InvalidIssueUrlError('Issue id in URL is not a valid number')
  }

  // Additional safety: restrict owner and repository name to expected patterns
  // GitHub owners and repo names are typically alphanumeric with dashes/underscores and dots.
  const ownerRepoPattern = /^[A-Za-z0-9][A-Za-z0-9-_.]*$/
  if (!ownerRepoPattern.test(userOrCompany)) {
    throw new InvalidIssueUrlError('Repository URL contains an invalid owner/organization name')
  }
  if (!ownerRepoPattern.test(projectName)) {
    throw new InvalidIssueUrlError('Repository URL contains an invalid project name')
  }

  return { userOrCompany, projectName, issueId }
}
