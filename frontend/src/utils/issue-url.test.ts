import { getIssueUrlProblem } from './issue-url'

describe('getIssueUrlProblem', () => {
  it('accepts a GitHub issue link', () => {
    expect(getIssueUrlProblem('https://github.com/worknenjoy/gitpay/issues/123', 'github')).toBe(
      null
    )
  })

  it('accepts a Bitbucket issue link', () => {
    expect(getIssueUrlProblem('https://bitbucket.org/owner/repo/issues/7', 'bitbucket')).toBe(null)
  })

  it('flags a repository link as not an issue', () => {
    expect(getIssueUrlProblem('https://github.com/claudianus/SuperBlendLuxCore', 'github')).toBe(
      'not_an_issue'
    )
  })

  it('flags pull requests and non-numeric issue ids as not an issue', () => {
    expect(getIssueUrlProblem('https://github.com/a/b/pull/12', 'github')).toBe('not_an_issue')
    expect(getIssueUrlProblem('https://github.com/a/b/issues/new', 'github')).toBe('not_an_issue')
  })

  it('flags other hosts, a host that does not match the provider, and text as invalid', () => {
    expect(getIssueUrlProblem('https://gitlab.com/a/b/issues/1', 'github')).toBe('invalid')
    expect(getIssueUrlProblem('https://bitbucket.org/a/b/issues/1', 'github')).toBe('invalid')
    expect(getIssueUrlProblem('not a url', 'github')).toBe('invalid')
  })
})
