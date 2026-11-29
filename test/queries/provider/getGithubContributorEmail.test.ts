import { expect } from 'chai'
import nock from 'nock'
import { getGithubContributorEmail } from '../../../src/queries/provider/github/getGithubContributorEmail'

const pr = {
  user: { login: 'octo-dev' },
  pull_request: { url: 'https://api.github.com/repos/acme/app/pulls/7' }
}

describe('getGithubContributorEmail', () => {
  afterEach(() => nock.cleanAll())

  it('uses the public profile email', async () => {
    nock('https://api.github.com')
      .get('/users/octo-dev')
      .query(true)
      .reply(200, { login: 'octo-dev', email: 'octo@example.com' })
    expect(await getGithubContributorEmail('octo-dev', pr)).to.deep.equal({
      email: 'octo@example.com',
      source: 'profile'
    })
  })

  it('falls back to the PR commit author email, skipping noreply and other authors', async () => {
    nock('https://api.github.com').get('/users/octo-dev').query(true).reply(200, { email: null })
    nock('https://api.github.com')
      .get('/repos/acme/app/pulls/7/commits')
      .query(true)
      .reply(200, [
        { author: { login: 'octo-dev' }, commit: { author: { email: '1+octo@users.noreply.github.com' } } },
        { author: { login: 'someone-else' }, commit: { author: { email: 'other@example.com' } } },
        { author: { login: 'Octo-Dev' }, commit: { author: { email: 'octo@work.dev' } } }
      ])
    expect(await getGithubContributorEmail('octo-dev', pr)).to.deep.equal({
      email: 'octo@work.dev',
      source: 'commit'
    })
  })

  it('returns null when only noreply addresses exist', async () => {
    nock('https://api.github.com')
      .get('/users/octo-dev')
      .query(true)
      .reply(200, { email: 'octo@users.noreply.github.com' })
    nock('https://api.github.com')
      .get('/repos/acme/app/pulls/7/commits')
      .query(true)
      .reply(200, [
        { author: { login: 'octo-dev' }, commit: { author: { email: '1+octo@users.noreply.github.com' } } }
      ])
    expect(await getGithubContributorEmail('octo-dev', pr)).to.equal(null)
  })

  it('returns null instead of throwing on GitHub errors', async () => {
    nock('https://api.github.com').get('/users/octo-dev').query(true).reply(500)
    nock('https://api.github.com').get('/repos/acme/app/pulls/7/commits').query(true).reply(404)
    expect(await getGithubContributorEmail('octo-dev', pr)).to.equal(null)
  })
})
