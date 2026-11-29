import Models from '../../../models'
import { refundStripePayment } from '../../payments/refunds/refundStripePayment'
import { refundPaypalPayment } from '../../payments/refunds/refundPaypalPayment'
import { refundWalletPayment } from '../../payments/refunds/refundWalletPayment'
import { refundWhopPayment } from '../../payments/refunds/refundWhopPayment'
import { markIssueStateAsClosed } from '../../../mutations/issue/state/markIssueStateAsClosed'
import { ClosedReasons } from '../../../constants/task'
import PaymentMail from '../../../mail/payment'
import {
  buildRefundFailedComment,
  extractRefundFailureReason
} from '../pendingTasks/refundPendingTasksService'

const models = Models as any

export interface UnclaimedBountyRefundOrderResult {
  orderId: number
  provider: string
  status: 'refunded' | 'failed'
  reason?: string
}

/** Why the bounty is being refunded, shown to each sponsor in the refund email */
export interface UnclaimedBountyRefundContext {
  flow: 'gitpay_user' | 'not_on_gitpay'
  notices: number
  firstNotifiedAt?: Date | string | null
  months: number
}

export interface UnclaimedBountyRefundResult {
  taskId: number
  closed: boolean
  orders: UnclaimedBountyRefundOrderResult[]
}

/** Refunds one order without the generic refund email; returns the amount actually refunded. */
const refundOrderByProvider = async (order: any): Promise<number> => {
  const provider = String(order.provider || '').toLowerCase()
  const orderId = order.id
  switch (provider) {
    case 'stripe':
      await refundStripePayment({ orderId, skipMail: true })
      return Number(order.amount) || 0
    case 'paypal':
      await refundPaypalPayment({ orderId, skipMail: true })
      return Number(order.amount) || 0
    case 'wallet':
      await refundWalletPayment({ orderId, skipMail: true })
      return Number(order.amount) || 0
    case 'whop': {
      // Whop deducts its non-refundable processing fee, so the amount can be lower
      const result = await refundWhopPayment({
        orderId,
        reason: 'unclaimed_bounty',
        skipMail: true
      })
      return Number(result?.refundedAmount ?? order.amount) || 0
    }
    default:
      throw new Error(`unknown provider "${provider}"`)
  }
}

const notifySponsor = async (
  order: any,
  task: any,
  refundedAmount: number,
  context: UnclaimedBountyRefundContext
) => {
  // Mail must not fail the refund: the provider and the order are already updated.
  try {
    const user = order.User ?? (order.userId ? await models.User.findByPk(order.userId) : null)
    await PaymentMail.unclaimedBountyRefunded(user, task, order, { ...context, refundedAmount })
  } catch (err) {
    console.error(`Unclaimed bounty refund mail failed for order ${order.id}:`, err)
  }
}

/**
 * Refund every paid order of an unclaimed bounty to its sponsor, then close the task.
 * Each sponsor gets `PaymentMail.unclaimedBountyRefunded`, explaining why (instead of the
 * generic refund email).
 * The task is closed only when all orders were refunded; otherwise the failure is written
 * on the order comment and the task stays funded so the next run retries.
 */
export const refundUnclaimedBountyOrders = async (
  taskId: number,
  context: UnclaimedBountyRefundContext
): Promise<UnclaimedBountyRefundResult> => {
  const orders = await models.Order.findAll({
    where: { TaskId: taskId, paid: true, status: 'succeeded' },
    include: [models.User]
  })
  const task = await models.Task.findByPk(taskId)

  const results: UnclaimedBountyRefundOrderResult[] = []

  for (const order of orders) {
    const provider = String(order.provider || '').toLowerCase()
    try {
      const refundedAmount = await refundOrderByProvider(order)
      results.push({ orderId: order.id, provider, status: 'refunded' })
      await notifySponsor(order, task, refundedAmount, context)
    } catch (err) {
      const reason = extractRefundFailureReason(err)
      console.error(`Failed to refund order ${order.id} for task ${taskId}: ${reason}`)
      results.push({ orderId: order.id, provider, status: 'failed', reason })
      try {
        await models.Order.update(
          { comment: buildRefundFailedComment(provider, reason) },
          { where: { id: order.id } }
        )
      } catch {
        // secondary failure — the primary error is already in results
      }
    }
  }

  const allRefunded = results.every((r) => r.status === 'refunded')
  if (allRefunded) {
    await markIssueStateAsClosed(
      taskId,
      'refunded unclaimed bounty to original sponsors',
      ClosedReasons.REFUNDED
    )
  }

  return { taskId, closed: allRefunded, orders: results }
}
