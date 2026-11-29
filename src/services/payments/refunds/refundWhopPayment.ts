import Models from '../../../models'
import PaymentMail from '../../../mail/payment'
import { getPaymentProvider } from '../../../providers'
import { updateOrderAsRefunded } from '../../../mutations/order/updateOrderAsRefunded'

const models = Models as any

export type RefundWhopPaymentReason = 'old_open_bounty' | 'unclaimed_bounty'

type RefundWhopPaymentParams = {
  orderId: number
  /** Skip the refund email; the caller sends its own notification */
  skipMail?: boolean
  reason?: RefundWhopPaymentReason
  ageDays?: number | null
}

const toCents = (major: number) => Math.round(major * 100)

/**
 * Amount that can be returned to the sponsor without the refund costing Gitpay money.
 *
 * - A: bounty value (`order.amount`, before fees)
 * - T: what Whop charged (bounty + Gitpay fee)
 * - N: what reached Gitpay after Whop's non-refundable processing fee
 *
 * Gitpay's fee (T − A) stays reserved; Whop's processing fee comes out of the refund:
 *   refundable = min(A, N − (T − A)) − alreadyRefunded
 *
 * All values in cents. Returns null when the Whop data needed for the math is missing.
 */
export const calculateWhopRefundableCents = ({
  bountyCents,
  totalCents,
  amountAfterFeesCents,
  alreadyRefundedCents
}: {
  bountyCents: number
  totalCents: number | null
  amountAfterFeesCents: number | null
  alreadyRefundedCents: number
}) => {
  if (totalCents == null || amountAfterFeesCents == null) return null
  const gitpayFeeCents = Math.max(0, totalCents - bountyCents)
  const heldForBountyCents = amountAfterFeesCents - gitpayFeeCents
  const refundableCents = Math.min(bountyCents, heldForBountyCents) - alreadyRefundedCents
  return {
    refundableCents,
    gitpayFeeCents,
    processingFeeCents: Math.max(0, totalCents - amountAfterFeesCents)
  }
}

export async function refundWhopPayment({ orderId, skipMail }: RefundWhopPaymentParams) {
  const order = await models.Order.findByPk(orderId, {
    include: [models.User, models.Task]
  })

  if (!order) {
    throw new Error('order_not_found')
  }

  if (String(order.provider).toLowerCase() !== 'whop') {
    throw new Error('invalid_provider')
  }

  if (order.status === 'refunded') {
    return order.dataValues ?? order
  }

  if (!order.source) {
    throw new Error('whop_payment_reference_missing')
  }

  const paymentProvider = getPaymentProvider('whop') as any

  // Orders marked paid from a membership webhook stored the membership id (mem_…) instead of
  // the payment id; resolve it to this order's payment.
  const storedSource: string = order.source
  const storedMembershipId = storedSource.startsWith('mem_') ? storedSource : null
  let paymentId = storedSource
  if (!paymentId.startsWith('pay_')) {
    const resolved = storedMembershipId
      ? await paymentProvider.findBountyOrderPayment({
          orderId: order.id,
          membershipId: storedMembershipId
        })
      : null
    if (!resolved) {
      throw new Error(`whop_payment_reference_unresolved (source=${storedSource})`)
    }
    paymentId = resolved
  }

  const payment = await paymentProvider.retrievePayment(paymentId)

  // Never refund a payment that belongs to another order.
  const metaOrderId = payment.metadata?.order_id
  const orderMismatch =
    metaOrderId != null && metaOrderId !== '' && String(metaOrderId) !== String(order.id)
  const membershipMismatch =
    storedMembershipId != null &&
    payment.membershipId != null &&
    payment.membershipId !== storedMembershipId
  if (orderMismatch || membershipMismatch) {
    throw new Error(
      `whop_payment_order_mismatch (payment=${paymentId}, metadata.order_id=${metaOrderId ?? '-'}, membership=${payment.membershipId ?? '-'})`
    )
  }

  if (paymentId !== storedSource) {
    // Repair the order so later refunds and refund webhooks can match the payment
    await models.Order.update({ source: paymentId }, { where: { id: order.id } })
  }

  const bountyCents = toCents(Number(order.amount) || 0)
  const amounts = calculateWhopRefundableCents({
    bountyCents,
    totalCents: payment.total != null ? toCents(payment.total) : null,
    amountAfterFeesCents: payment.amountAfterFees != null ? toCents(payment.amountAfterFees) : null,
    alreadyRefundedCents: toCents(payment.refundedAmount || 0)
  })

  // Fail safe: never fall back to refunding the full order amount.
  if (!amounts || amounts.refundableCents <= 0) {
    throw new Error(
      `whop_refund_amount_unavailable (total=${payment.total}, amount_after_fees=${payment.amountAfterFees}, refunded=${payment.refundedAmount})`
    )
  }

  const refund = await paymentProvider.refund({
    paymentReference: paymentId,
    amountCents: amounts.refundableCents
  })

  if (!refund?.refundId) {
    throw new Error('whop_refund_failed')
  }

  const refundedMajor = (amounts.refundableCents / 100).toFixed(2)
  const comment =
    `Whop refund ${refund.refundId}: refunded ${refundedMajor} of ${(bountyCents / 100).toFixed(2)} ` +
    `(Whop processing fee ${(amounts.processingFeeCents / 100).toFixed(2)} not refundable; ` +
    `Gitpay fee ${(amounts.gitpayFeeCents / 100).toFixed(2)} retained)`

  // Order has no refund_id column; the Whop refund id is kept in the comment below
  await updateOrderAsRefunded({ id: order.id })
  await models.Order.update({ comment }, { where: { id: order.id } })

  const userId = order.userId ?? order.dataValues?.userId ?? null
  const taskId = order.TaskId ?? order.dataValues?.TaskId ?? null
  const orderData = { ...(order.dataValues ?? {}), status: 'refunded', paid: false, comment }

  // Mail must not fail the refund: Whop + order are already updated.
  try {
    const user = (userId != null ? await models.User.findByPk(userId) : null) || order.User
    const task = (taskId != null ? await models.Task.findByPk(taskId) : null) || order.Task
    if (!skipMail && user?.email) {
      // Show the sponsor the amount actually returned
      await PaymentMail.refund(user, task, { ...orderData, amount: refundedMajor })
    }
  } catch (mailErr) {
    console.error(
      `refundWhopPayment: refund succeeded for order ${order.id} but mail failed:`,
      mailErr
    )
  }

  return { ...orderData, refundedAmount: refundedMajor }
}
