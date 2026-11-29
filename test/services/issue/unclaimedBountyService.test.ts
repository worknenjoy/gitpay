import { expect } from 'chai'
import nock from 'nock'
import sinon from 'sinon'
import moment from 'moment'
import Models from '../../../src/models'
import ClaimMail from '../../../src/mail/templates/issue/claim'
import PaymentMail from '../../../src/mail/payment'
import { truncateModels } from '../../helpers'
import { withPaymentProvider, pinWhopApiForTests, WHOP_API_HOST } from '../../helpers/whop'
import { UserFactory, IssueFactory, OrderFactory } from '../../factories'
import {
  processUnclaimedBounty,
  isRefundWindowReached
} from '../../../src/services/issues/claims/unclaimedBountyService'
import { refundUnclaimedBountyOrders } from '../../../src/services/issues/claims/refundUnclaimedBountyOrders'

const models = Models as any

const mergedPr = (login: string) => ({
  html_url: 'https://github.com/acme/app/pull/7',
  user: { id: 42, login },
  pull_request: {
    html_url: 'https://github.com/acme/app/pull/7',
    url: 'https://api.github.com/repos/acme/app/pulls/7',
    merged_at: '2026-10-01T00:00:00Z'
  }
})

const nockContributorEmail = (login: string, email: string | null) => {
  nock('https://api.github.com').get(`/users/${login}`).query(true).reply(200, { email })
  nock('https://api.github.com').get('/repos/acme/app/pulls/7/commits').query(true).reply(200, [])
}

describe('unclaimedBountyService - processUnclaimedBounty', () => {
  let owner: any
  let issue: any
  let mail: Record<string, sinon.SinonStub>

  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.User)
    await truncateModels(models.Order)
    owner = await UserFactory({ email: 'owner@example.com', receiveNotifications: true })
    issue = await IssueFactory({
      userId: owner.id,
      status: 'closed',
      state: 'funded',
      value: 100,
      paid: false,
      url: 'https://github.com/acme/app/issues/1'
    })
    mail = {
      claim: sinon.stub(ClaimMail, 'notifyUnclaimedBounties').resolves(),
      contributor: sinon.stub(ClaimMail, 'notifyContributorNotOnGitpay').resolves(),
      owner: sinon.stub(ClaimMail, 'notifyOwnerContributorNotOnGitpay').resolves()
    }
  })

  afterEach(() => {
    nock.cleanAll()
    sinon.restore()
  })

  describe('Flow A - contributor on Gitpay', () => {
    it('sends the claim email and starts the claim counters', async () => {
      const contributor = await UserFactory({ email: 'dev@example.com', provider_username: 'dev' })
      const result = await processUnclaimedBounty({
        issue,
        mergedPrs: [mergedPr('dev')],
        gitpayUsers: [contributor]
      })

      expect(result.flow).to.equal('gitpay_user')
      expect(result.action).to.equal('notified_claim')
      expect(mail.claim.calledOnce).to.equal(true)
      const updated = await models.Task.findByPk(issue.id)
      expect(updated.claim_retries).to.equal(1)
      expect(updated.claim_first_notified_at).to.not.equal(null)
      expect(updated.invite_retries).to.equal(0)
    })

    it('waits while the refund window has not passed', async () => {
      const contributor = await UserFactory({ email: 'dev@example.com' })
      await issue.update({
        claim_retries: 3,
        claim_first_notified_at: moment().subtract(2, 'months').toDate()
      })
      const result = await processUnclaimedBounty({
        issue,
        mergedPrs: [mergedPr('dev')],
        gitpayUsers: [contributor]
      })
      expect(result.action).to.equal('waiting_refund_window')
      expect(mail.claim.called).to.equal(false)
      expect((await models.Task.findByPk(issue.id)).state).to.equal('funded')
    })

    it('refunds once 3 months passed since the first notice', async () => {
      const contributor = await UserFactory({ email: 'dev@example.com' })
      await issue.update({
        claim_retries: 3,
        claim_first_notified_at: moment().subtract(4, 'months').toDate()
      })
      const result = await processUnclaimedBounty({
        issue,
        mergedPrs: [mergedPr('dev')],
        gitpayUsers: [contributor]
      })
      expect(result.action).to.equal('refunded')
      const updated = await models.Task.findByPk(issue.id)
      expect(updated.state).to.equal('closed')
      expect(updated.closed_reason).to.equal('refunded')
    })
  })

  describe('Flow B - contributor not on Gitpay', () => {
    it('invites the contributor directly when a GitHub email is found', async () => {
      nockContributorEmail('outsider', 'outsider@example.com')
      const result = await processUnclaimedBounty({
        issue,
        mergedPrs: [mergedPr('outsider')],
        gitpayUsers: []
      })

      expect(result.flow).to.equal('not_on_gitpay')
      expect(result.action).to.equal('invited_contributor')
      expect(mail.contributor.calledOnce).to.equal(true)
      const [recipient, , , progress] = mail.contributor.firstCall.args
      expect(recipient).to.include({ email: 'outsider@example.com', username: 'outsider' })
      expect(progress).to.deep.equal({ notice: 1, limit: 3 })
      expect(mail.owner.called).to.equal(false)
      const updated = await models.Task.findByPk(issue.id)
      expect(updated.invite_retries).to.equal(1)
      expect(updated.invite_first_notified_at).to.not.equal(null)
      expect(updated.claim_retries).to.equal(0)
    })

    it('falls back to the task owner when the contributor has no reachable email', async () => {
      nockContributorEmail('outsider', '1+outsider@users.noreply.github.com')
      const result = await processUnclaimedBounty({
        issue,
        mergedPrs: [mergedPr('outsider')],
        gitpayUsers: []
      })
      expect(result.action).to.equal('notified_owner')
      expect(mail.owner.calledOnce).to.equal(true)
      expect(mail.owner.firstCall.args[0].id).to.equal(owner.id)
      expect(mail.contributor.called).to.equal(false)
    })

    it('still counts the notice when nobody can be reached', async () => {
      await owner.update({ receiveNotifications: false })
      nockContributorEmail('outsider', null)
      const result = await processUnclaimedBounty({
        issue,
        mergedPrs: [mergedPr('outsider')],
        gitpayUsers: []
      })
      expect(result.action).to.equal('skipped_no_recipient')
      expect(mail.owner.called).to.equal(false)
      expect((await models.Task.findByPk(issue.id)).invite_retries).to.equal(1)
    })
  })

  it('moves to Flow A with fresh counters when the contributor joins Gitpay', async () => {
    await issue.update({
      invite_retries: 3,
      invite_first_notified_at: moment().subtract(4, 'months').toDate()
    })
    const contributor = await UserFactory({ email: 'joined@example.com' })
    const result = await processUnclaimedBounty({
      issue,
      mergedPrs: [mergedPr('outsider')],
      gitpayUsers: [contributor]
    })
    expect(result.action).to.equal('notified_claim')
    const updated = await models.Task.findByPk(issue.id)
    expect(updated.claim_retries).to.equal(1)
    expect(updated.invite_retries).to.equal(3)
    expect(updated.state).to.equal('funded')
  })

  it('does not record the notice when sending throws', async () => {
    mail.claim.rejects(new Error('sendgrid down'))
    const contributor = await UserFactory({ email: 'dev@example.com' })
    const result = await processUnclaimedBounty({
      issue,
      mergedPrs: [mergedPr('dev')],
      gitpayUsers: [contributor]
    })
    expect(result.action).to.equal('notify_failed')
    expect((await models.Task.findByPk(issue.id)).claim_retries).to.equal(0)
  })
})

describe('unclaimedBountyService - isRefundWindowReached', () => {
  it('accepts the monthly run exactly 3 months after the first notice', () => {
    expect(isRefundWindowReached(moment().subtract(3, 'months').add(1, 'hour').toDate())).to.equal(
      true
    )
  })
  it('rejects 2 months', () => {
    expect(isRefundWindowReached(moment().subtract(2, 'months').toDate())).to.equal(false)
  })
  it('rejects a missing first notice', () => {
    expect(isRefundWindowReached(null)).to.equal(false)
  })
})

const refundContext = {
  flow: 'not_on_gitpay' as const,
  notices: 3,
  firstNotifiedAt: moment().subtract(3, 'months').toDate(),
  months: 3
}

describe('refundUnclaimedBountyOrders', () => {
  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.User)
    await truncateModels(models.Order)
    process.env.WHOP_API_KEY = 'test_whop_key'
    process.env.WHOP_COMPANY_ID = 'biz_test_platform'
    pinWhopApiForTests()
  })

  afterEach(() => {
    nock.cleanAll()
    sinon.restore()
  })

  it('keeps the task funded and records the reason when a Whop refund cannot be computed', async () => {
    const sponsor = await UserFactory({ email: 'sponsor@example.com' })
    const task = await IssueFactory({ userId: sponsor.id, state: 'funded', value: 100 })
    const order = await OrderFactory({
      provider: 'whop',
      source: 'pay_missing_fees',
      amount: 100,
      status: 'succeeded',
      paid: true,
      userId: sponsor.id,
      TaskId: task.id
    })
    nock(WHOP_API_HOST)
      .get('/api/v1/payments/pay_missing_fees')
      .reply(200, { id: 'pay_missing_fees', total: 108 })

    const result = await withPaymentProvider('whop', () => refundUnclaimedBountyOrders(task.id, refundContext))

    expect(result.closed).to.equal(false)
    expect(result.orders[0]).to.include({ provider: 'whop', status: 'failed' })
    expect((await models.Task.findByPk(task.id)).state).to.equal('funded')
    expect((await models.Order.findByPk(order.id)).comment).to.match(
      /whop refund failed.*whop_refund_amount_unavailable/
    )
  })
  it('sends the sponsor the unclaimed-bounty notice with the amount actually refunded, not the generic one', async () => {
    const genericRefund = sinon.stub(PaymentMail, 'refund').resolves()
    const unclaimedNotice = sinon.stub(PaymentMail, 'unclaimedBountyRefunded').resolves()
    const sponsor = await UserFactory({ email: 'sponsor@example.com' })
    const task = await IssueFactory({ userId: sponsor.id, state: 'funded', value: 100 })
    await OrderFactory({
      provider: 'whop',
      source: 'pay_ok',
      amount: 100,
      status: 'succeeded',
      paid: true,
      userId: sponsor.id,
      TaskId: task.id
    })
    nock(WHOP_API_HOST)
      .get('/api/v1/payments/pay_ok')
      .reply(200, { id: 'pay_ok', total: 108, amount_after_fees: 104.5, refunds: [] })
    nock(WHOP_API_HOST)
      .post('/api/v1/payments/pay_ok/refund')
      .reply(200, { id: 'pay_ok', refunds: [{ id: 'rf_ok', status: 'succeeded' }] })

    const result = await withPaymentProvider('whop', () =>
      refundUnclaimedBountyOrders(task.id, refundContext)
    )

    expect(result.closed).to.equal(true)
    expect(genericRefund.called).to.equal(false)
    expect(unclaimedNotice.calledOnce).to.equal(true)
    const [user, mailTask, , meta] = unclaimedNotice.firstCall.args
    expect(user.id).to.equal(sponsor.id)
    expect(mailTask.id).to.equal(task.id)
    expect(meta).to.include({ refundedAmount: 96.5, flow: 'not_on_gitpay', notices: 3, months: 3 })
  })
})
