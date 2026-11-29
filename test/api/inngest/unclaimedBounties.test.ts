import { expect } from 'chai'
import sinon from 'sinon'
import nock from 'nock'
import '../../../src/server'
import Models from '../../../src/models'
import ClaimMail from '../../../src/mail/templates/issue/claim'
import { truncateModels } from '../../helpers'
import { UserFactory, IssueFactory } from '../../factories'
import {
  unclaimedBounties,
  unclaimedBountiesHandler
} from '../../../src/inngest/functions/unclaimedBounties'

const models = Models as any

const makeStep = () => {
  const ran: string[] = []
  return {
    ran,
    step: {
      run: async (id: string, fn: () => Promise<any>) => {
        ran.push(id)
        // Inngest serializes step output: mimic it so non-serializable data would show up
        return JSON.parse(JSON.stringify((await fn()) ?? null))
      }
    }
  }
}

describe('Inngest unclaimed-bounties function', () => {
  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.User)
    await truncateModels(models.Order)
  })

  afterEach(() => {
    nock.cleanAll()
    sinon.restore()
  })

  it('registers with id unclaimed-bounties and monthly cron + event triggers', () => {
    const config = (unclaimedBounties as any).getConfig({
      baseUrl: new URL('http://localhost/api/inngest'),
      appPrefix: 'gitpay'
    })
    const triggers = JSON.parse(JSON.stringify(config[0].triggers))
    expect(config[0].id).to.equal('gitpay-unclaimed-bounties')
    expect(triggers).to.deep.include({ cron: 'TZ=UTC 0 9 1 * *' })
    expect(triggers).to.deep.include({ event: 'bounties/unclaimed.requested' })
  })

  it('processes each bounty in its own step without leaking emails into step output', async () => {
    const owner = await UserFactory({ email: 'owner@example.com', receiveNotifications: true })
    const issue = await IssueFactory({
      userId: owner.id,
      status: 'closed',
      state: 'funded',
      value: 50,
      paid: false,
      url: 'https://github.com/acme/app/issues/3'
    })
    nock('https://api.github.com')
      .get('/repos/acme/app/issues/3/timeline')
      .query(true)
      .reply(200, [
        {
          event: 'cross-referenced',
          source: {
            issue: {
              html_url: 'https://github.com/acme/app/pull/9',
              user: { id: 99, login: 'outsider' },
              pull_request: {
                html_url: 'https://github.com/acme/app/pull/9',
                url: 'https://api.github.com/repos/acme/app/pulls/9',
                merged_at: '2026-10-01T00:00:00Z'
              }
            }
          }
        }
      ])
    nock('https://api.github.com')
      .get('/users/outsider')
      .query(true)
      .reply(200, { email: 'outsider@example.com' })
    const contributorMail = sinon.stub(ClaimMail, 'notifyContributorNotOnGitpay').resolves()

    const { step, ran } = makeStep()
    const result = await unclaimedBountiesHandler({ step, logger: { info: () => {} } })

    expect(ran).to.deep.equal(['find-candidates', `process-issue-${issue.id}`])
    expect(result).to.deep.equal({ processed: 1, counts: { invited_contributor: 1 } })
    expect(contributorMail.calledOnce).to.equal(true)
    expect(JSON.stringify(result)).to.not.include('outsider@example.com')
    expect((await models.Task.findByPk(issue.id)).invite_retries).to.equal(1)
  })
  it('uses the connected PR author when a mention-only PR is also merged', async () => {
    const owner = await UserFactory({ email: 'owner2@example.com', receiveNotifications: true })
    const issue = await IssueFactory({
      userId: owner.id,
      status: 'closed',
      state: 'funded',
      value: 30,
      paid: false,
      url: 'https://github.com/acme/app/issues/4'
    })
    const prIssue = (number: number, login: string) => ({
      html_url: `https://github.com/acme/app/pull/${number}`,
      user: { id: number, login },
      pull_request: {
        html_url: `https://github.com/acme/app/pull/${number}`,
        url: `https://api.github.com/repos/acme/app/pulls/${number}`,
        merged_at: '2026-10-01T00:00:00Z'
      }
    })
    nock('https://api.github.com')
      .get('/repos/acme/app/issues/4/timeline')
      .query((q) => q.per_page === '100')
      .reply(200, [
        { event: 'cross-referenced', source: { issue: prIssue(11, 'mentioner') } },
        { event: 'connected', source: { issue: prIssue(12, 'solver') } }
      ])
    nock('https://api.github.com').get('/users/solver').query(true).reply(200, { email: 'solver@example.com' })
    const contributorMail = sinon.stub(ClaimMail, 'notifyContributorNotOnGitpay').resolves()

    const { step } = makeStep()
    const result = await unclaimedBountiesHandler({ step, logger: { info: () => {} } })

    expect(result.counts).to.deep.equal({ invited_contributor: 1 })
    expect(contributorMail.firstCall.args[0]).to.include({ username: 'solver' })
    expect((await models.Task.findByPk(issue.id)).invite_retries).to.equal(1)
  })
})
