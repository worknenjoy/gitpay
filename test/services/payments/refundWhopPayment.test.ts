import { expect } from 'chai'
import nock from 'nock'
import sinon from 'sinon'
import Models from '../../../src/models'
import PaymentMail from '../../../src/mail/payment'
import { truncateModels } from '../../helpers'
import { withPaymentProvider, pinWhopApiForTests, WHOP_API_HOST } from '../../helpers/whop'
import { UserFactory, IssueFactory, OrderFactory } from '../../factories'
import {
  refundWhopPayment,
  calculateWhopRefundableCents
} from '../../../src/services/payments/refunds/refundWhopPayment'

const models = Models as any

describe('refundWhopPayment', () => {
  let order: any

  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.User)
    await truncateModels(models.Order)
    process.env.WHOP_API_KEY = 'test_whop_key'
    process.env.WHOP_COMPANY_ID = 'biz_test_platform'
    pinWhopApiForTests()
    sinon.stub(PaymentMail, 'refund').resolves()
    const user = await UserFactory({ email: 'sponsor@example.com' })
    const task = await IssueFactory({ userId: user.id, value: 100, state: 'funded' })
    order = await OrderFactory({
      provider: 'whop',
      source: 'pay_test_123',
      amount: 100,
      status: 'succeeded',
      paid: true,
      userId: user.id,
      TaskId: task.id
    })
  })

  afterEach(() => {
    nock.cleanAll()
    sinon.restore()
  })

  it('refunds the bounty minus the Whop processing fee and keeps the Gitpay fee', async () => {
    nock(WHOP_API_HOST)
      .get('/api/v1/payments/pay_test_123')
      .reply(200, { id: 'pay_test_123', total: 108, amount_after_fees: 104.5, refunds: [] })
    let refundBody: any
    nock(WHOP_API_HOST)
      .post('/api/v1/payments/pay_test_123/refund', (body) => {
        refundBody = body
        return true
      })
      .reply(200, { id: 'pay_test_123', refunds: [{ id: 'rf_1', status: 'succeeded' }] })

    const result = await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))

    expect(refundBody).to.deep.equal({ partial_amount: 96.5 })
    expect(result.refundedAmount).to.equal('96.50')
    const updated = await models.Order.findByPk(order.id)
    expect(updated.status).to.equal('refunded')
    expect(updated.paid).to.equal(false)
    expect(updated.comment).to.match(
      /Whop refund rf_1: refunded 96\.50 of 100\.00.*processing fee 3\.50.*Gitpay fee 8\.00/
    )
    expect((PaymentMail.refund as sinon.SinonStub).firstCall.args[2].amount).to.equal('96.50')
  })

  it('never refunds more than the bounty value', async () => {
    nock(WHOP_API_HOST)
      .get('/api/v1/payments/pay_test_123')
      .reply(200, { id: 'pay_test_123', total: 108, amount_after_fees: 108, refunds: [] })
    let refundBody: any
    nock(WHOP_API_HOST)
      .post('/api/v1/payments/pay_test_123/refund', (body) => {
        refundBody = body
        return true
      })
      .reply(200, { id: 'pay_test_123', refunds: [{ id: 'rf_2', status: 'succeeded' }] })

    await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))
    expect(refundBody).to.deep.equal({ partial_amount: 100 })
  })

  it('does not refund when Whop omits amount_after_fees', async () => {
    nock(WHOP_API_HOST)
      .get('/api/v1/payments/pay_test_123')
      .reply(200, { id: 'pay_test_123', total: 108, refunds: [] })
    const refundCall = nock(WHOP_API_HOST).post('/api/v1/payments/pay_test_123/refund').reply(200, {})

    let error: any
    try {
      await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))
    } catch (err) {
      error = err
    }
    expect(error?.message).to.match(/whop_refund_amount_unavailable/)
    expect(refundCall.isDone()).to.equal(false)
    expect((await models.Order.findByPk(order.id)).status).to.equal('succeeded')
  })

  it('returns early when the order is already refunded', async () => {
    await order.update({ status: 'refunded', paid: false })
    const result = await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))
    expect(result.status).to.equal('refunded')
  })

  describe('order stored a membership id (mem_)', () => {
    const otherOrderPayment = {
      id: 'pay_other_order',
      status: 'paid',
      created_at: '2026-11-29T20:21:17Z',
      membership: { id: 'mem_other' },
      metadata: { order_id: '999' }
    }
    const thisOrderPayment = (orderId: number) => ({
      id: 'pay_this_order',
      status: 'paid',
      created_at: '2026-11-17T17:21:57Z',
      membership: { id: 'mem_this' },
      metadata: { order_id: String(orderId) }
    })
    const nockList = (data: any[], pageInfo: any = { has_next_page: false }, after?: string) =>
      nock(WHOP_API_HOST)
        .get('/api/v1/payments')
        .query((q) =>
          q.company_id === 'biz_test_platform' &&
          q.membership_id === 'mem_this' &&
          (after ? q.after === after : q.after === undefined)
        )
        .reply(200, { data, page_info: pageInfo })

    beforeEach(async () => {
      await order.update({ source: 'mem_this', amount: 50 })
    })

    it('ignores newer payments of other orders, refunds this order and repairs the source', async () => {
      // Whop ignores the membership filter and returns every company payment, newest first
      nockList([otherOrderPayment, thisOrderPayment(order.id)])
      nock(WHOP_API_HOST)
        .get('/api/v1/payments/pay_this_order')
        .reply(200, {
          ...thisOrderPayment(order.id),
          total: 54,
          amount_after_fees: 50.93,
          refunded_amount: 0
        })
      let refundBody: any
      nock(WHOP_API_HOST)
        .post('/api/v1/payments/pay_this_order/refund', (body) => {
          refundBody = body
          return true
        })
        .reply(200, { id: 'pay_this_order', refunds: [{ id: 'rf_this', status: 'succeeded' }] })
      const otherRefund = nock(WHOP_API_HOST).post('/api/v1/payments/pay_other_order/refund').reply(200, {})

      await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))

      expect(refundBody).to.deep.equal({ partial_amount: 46.93 })
      expect(otherRefund.isDone()).to.equal(false)
      const updated = await models.Order.findByPk(order.id)
      expect(updated.source).to.equal('pay_this_order')
      expect(updated.status).to.equal('refunded')
    })

    it('follows pagination to find the payment', async () => {
      nockList([otherOrderPayment], { has_next_page: true, end_cursor: 'cursor_2' })
      nockList([thisOrderPayment(order.id)], { has_next_page: false }, 'cursor_2')
      nock(WHOP_API_HOST)
        .get('/api/v1/payments/pay_this_order')
        .reply(200, { ...thisOrderPayment(order.id), total: 54, amount_after_fees: 50.93 })
      nock(WHOP_API_HOST)
        .post('/api/v1/payments/pay_this_order/refund')
        .reply(200, { id: 'pay_this_order', refunds: [{ id: 'rf_page2', status: 'succeeded' }] })

      await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))
      expect((await models.Order.findByPk(order.id)).status).to.equal('refunded')
    })

    it('does not resolve a membership payment whose metadata names another order', async () => {
      nockList([{ ...thisOrderPayment(order.id), metadata: { order_id: '999' } }])
      const refundCall = nock(WHOP_API_HOST).post(/\/refund$/).reply(200, {})
      let error: any
      try {
        await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))
      } catch (err) {
        error = err
      }
      expect(error?.message).to.match(/whop_payment_reference_unresolved/)
      expect(refundCall.isDone()).to.equal(false)
      expect((await models.Order.findByPk(order.id)).source).to.equal('mem_this')
    })

    it('does not guess when two paid payments match', async () => {
      nockList([
        thisOrderPayment(order.id),
        { ...thisOrderPayment(order.id), id: 'pay_this_order_2', metadata: {} }
      ])
      const refundCall = nock(WHOP_API_HOST).post(/\/refund$/).reply(200, {})
      let error: any
      try {
        await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))
      } catch (err) {
        error = err
      }
      expect(error?.message).to.match(/whop_payment_reference_unresolved/)
      expect(refundCall.isDone()).to.equal(false)
    })
  })

  it('refuses a stored payment id whose metadata belongs to another order', async () => {
    nock(WHOP_API_HOST)
      .get('/api/v1/payments/pay_test_123')
      .reply(200, {
        id: 'pay_test_123',
        total: 108,
        amount_after_fees: 104.5,
        metadata: { order_id: '999' }
      })
    const refundCall = nock(WHOP_API_HOST).post('/api/v1/payments/pay_test_123/refund').reply(200, {})
    let error: any
    try {
      await withPaymentProvider('whop', () => refundWhopPayment({ orderId: order.id }))
    } catch (err) {
      error = err
    }
    expect(error?.message).to.match(/whop_payment_order_mismatch/)
    expect(refundCall.isDone()).to.equal(false)
  })

  it('rejects orders from another provider', async () => {
    await order.update({ provider: 'stripe' })
    let error: any
    try {
      await refundWhopPayment({ orderId: order.id })
    } catch (err) {
      error = err
    }
    expect(error?.message).to.equal('invalid_provider')
  })
})

describe('calculateWhopRefundableCents', () => {
  it('subtracts earlier refunds', () => {
    const amounts = calculateWhopRefundableCents({
      bountyCents: 10000,
      totalCents: 10800,
      amountAfterFeesCents: 10450,
      alreadyRefundedCents: 2000
    })
    expect(amounts?.refundableCents).to.equal(7650)
  })

  it('is not positive when the processing fee eats the whole bounty', () => {
    const amounts = calculateWhopRefundableCents({
      bountyCents: 100,
      totalCents: 108,
      amountAfterFeesCents: 5,
      alreadyRefundedCents: 0
    })
    expect(amounts!.refundableCents).to.be.at.most(0)
  })

  it('returns null without Whop amounts', () => {
    expect(
      calculateWhopRefundableCents({
        bountyCents: 100,
        totalCents: null,
        amountAfterFeesCents: 90,
        alreadyRefundedCents: 0
      })
    ).to.equal(null)
  })
})
