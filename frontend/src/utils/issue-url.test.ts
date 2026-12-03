import { getIssueUrlProblem, isPublicGithubIssue, needsGithubAccessToImport } from './issue-url'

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

describe('isPublicGithubIssue', () => {
  const respond = (status: number) => jest.fn().mockResolvedValue({ ok: status < 300, status })

  it('asks the GitHub API for the issue', async () => {
    const fetchImpl = respond(200)
    await isPublicGithubIssue('https://github.com/owner/repo/issues/12', fetchImpl)
    expect(fetchImpl.mock.calls[0][0]).toBe('https://api.github.com/repos/owner/repo/issues/12')
  })

  it('is true for a public issue', async () => {
    expect(await isPublicGithubIssue('https://github.com/o/r/issues/1', respond(200))).toBe(true)
  })

  it('is false when GitHub says not found (private repo)', async () => {
    expect(await isPublicGithubIssue('https://github.com/o/r/issues/1', respond(404))).toBe(false)
  })

  it('is null when it cannot tell', async () => {
    expect(await isPublicGithubIssue('https://github.com/o/r/issues/1', respond(403))).toBe(null)
    const failing = jest.fn().mockRejectedValue(new Error('offline'))
    expect(await isPublicGithubIssue('https://github.com/o/r/issues/1', failing)).toBe(null)
  })
})

describe('needsGithubAccessToImport', () => {
  const respond = (status: number) => jest.fn().mockResolvedValue({ ok: status < 300, status })
  const url = 'https://github.com/o/r/issues/1'

  it('imports a public issue without GitHub access', async () => {
    expect(await needsGithubAccessToImport(url, 'github', respond(200))).toBe(false)
  })

  it('asks for GitHub access for a private repo or when unsure', async () => {
    expect(await needsGithubAccessToImport(url, 'github', respond(404))).toBe(true)
    expect(await needsGithubAccessToImport(url, 'github', respond(403))).toBe(true)
  })

  it('never asks for GitHub access for Bitbucket', async () => {
    const fetchImpl = respond(200)
    expect(
      await needsGithubAccessToImport('https://bitbucket.org/o/r/issues/1', 'bitbucket', fetchImpl)
    ).toBe(false)
    expect(fetchImpl).not.toHaveBeenCalled()
  })
})
