import { expect } from 'chai'
import Models from '../../../src/models'
import { truncateModels } from '../../helpers'
import { UserFactory, IssueFactory, OrderFactory } from '../../factories'
import { markBountyOrderPaid } from '../../../src/services/orders/markBountyOrderPaid'

const models = Models as any

describe('markBountyOrderPaid - payment id repair', () => {
  let order: any

  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.User)
    await truncateModels(models.Order)
    const user = await UserFactory({ email: 'sponsor@example.com' })
    const task = await IssueFactory({ userId: user.id, value: 50 })
    order = await OrderFactory({
      provider: 'whop',
      source: 'mem_from_membership_event',
      amount: 50,
      status: 'succeeded',
      paid: true,
      userId: user.id,
      TaskId: task.id
    })
  })

  it('replaces a membership id with the payment id when the payment event arrives later', async () => {
    const result = await markBountyOrderPaid({ orderId: order.id, paymentSourceId: 'pay_real', silent: true })
    expect(result).to.include({ skipped: true, reason: 'already_paid' })
    expect((await models.Order.findByPk(order.id)).source).to.equal('pay_real')
  })

  it('keeps an existing payment id', async () => {
    await order.update({ source: 'pay_first' })
    await markBountyOrderPaid({ orderId: order.id, paymentSourceId: 'pay_second', silent: true })
    expect((await models.Order.findByPk(order.id)).source).to.equal('pay_first')
  })

  it('does not overwrite with another membership id', async () => {
    await markBountyOrderPaid({ orderId: order.id, paymentSourceId: 'mem_other', silent: true })
    expect((await models.Order.findByPk(order.id)).source).to.equal('mem_from_membership_event')
  })
})
