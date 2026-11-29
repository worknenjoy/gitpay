import { expect } from 'chai'
import { extractLinkedPullRequests } from '../../../../src/queries/issue/pull-request/extractLinkedPullRequests'

const prEvent = (event: string, number: number, merged = true) => ({
  event,
  source: {
    issue: {
      html_url: `https://github.com/acme/app/pull/${number}`,
      user: { login: `dev${number}` },
      pull_request: {
        html_url: `https://github.com/acme/app/pull/${number}`,
        merged_at: merged ? '2026-10-01T00:00:00Z' : null
      }
    }
  }
})

describe('extractLinkedPullRequests', () => {
  it('picks up a PR that only mentions the issue ("solves #1") via cross-referenced', () => {
    const prs = extractLinkedPullRequests([prEvent('cross-referenced', 5)])
    expect(prs.map((pr) => pr.html_url)).to.deep.equal(['https://github.com/acme/app/pull/5'])
  })

  it('prefers connected PRs over cross-referenced mentions', () => {
    const prs = extractLinkedPullRequests([
      prEvent('cross-referenced', 5),
      prEvent('connected', 6),
      prEvent('cross-referenced', 7)
    ])
    expect(prs.map((pr) => pr.html_url)).to.deep.equal(['https://github.com/acme/app/pull/6'])
  })

  it('ignores mentions from plain issues and other events', () => {
    const prs = extractLinkedPullRequests([
      { event: 'cross-referenced', source: { issue: { html_url: 'https://github.com/acme/app/issues/9' } } },
      { event: 'labeled' },
      { event: 'closed', commit_id: 'abc' }
    ])
    expect(prs).to.deep.equal([])
  })

  it('removes duplicate references to the same PR', () => {
    const prs = extractLinkedPullRequests([prEvent('cross-referenced', 5), prEvent('cross-referenced', 5)])
    expect(prs).to.have.lengthOf(1)
  })

  it('handles an empty or missing timeline', () => {
    expect(extractLinkedPullRequests([])).to.deep.equal([])
    expect(extractLinkedPullRequests(undefined)).to.deep.equal([])
    expect(extractLinkedPullRequests({ message: 'Not Found' } as any)).to.deep.equal([])
  })
})
