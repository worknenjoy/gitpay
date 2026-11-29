import React from 'react'
import { AlertTitle } from '@mui/material'
import { LockOutlined as LockIcon, Replay as RefundIcon } from '@mui/icons-material'
import { FormattedMessage, FormattedNumber } from 'react-intl'
import CustomAlert from 'design-library/atoms/alerts/alert/alert'

/** Why a task was closed (Task.closed_reason). */
export type IssueClosedReason = 'refunded' | 'manual' | 'other'

type IssueClosedAlertProps = {
  reason: IssueClosedReason
  /** Which card shows it: funding (bounty) or sending solutions. */
  context: 'bounty' | 'solution'
  /** Refunded total, shown in the bounty context when greater than 0. */
  amount?: number
}

const money = (value: number) => (
  <FormattedNumber value={value} style="currency" currency="USD" minimumFractionDigits={2} />
)

const title = (reason: IssueClosedReason, context: IssueClosedAlertProps['context']) => {
  if (context === 'solution') {
    return (
      <FormattedMessage id="issue.closed.solution.title" defaultMessage="Closed for solutions" />
    )
  }
  return reason === 'refunded' ? (
    <FormattedMessage id="issue.closed.bounty.refunded.title" defaultMessage="Bounty refunded" />
  ) : (
    <FormattedMessage id="issue.closed.bounty.title" defaultMessage="Bounty closed" />
  )
}

const description = (
  reason: IssueClosedReason,
  context: IssueClosedAlertProps['context'],
  amount?: number
) => {
  if (context === 'solution') {
    return reason === 'refunded' ? (
      <FormattedMessage
        id="issue.closed.solution.refunded.description"
        defaultMessage="The bounty for this issue was refunded to its sponsors because it wasn't claimed, so solutions can no longer be sent."
      />
    ) : (
      <FormattedMessage
        id="issue.closed.solution.description"
        defaultMessage="This issue is closed, so solutions can no longer be sent."
      />
    )
  }
  if (reason !== 'refunded') {
    return (
      <FormattedMessage
        id="issue.closed.bounty.description"
        defaultMessage="This issue is closed and can't receive new funding."
      />
    )
  }
  return amount && amount > 0 ? (
    <FormattedMessage
      id="issue.closed.bounty.refunded.amount"
      defaultMessage="The {amount} was returned to the sponsors because nobody claimed it after the notice period. This issue can't receive new funding."
      values={{ amount: money(amount) }}
    />
  ) : (
    <FormattedMessage
      id="issue.closed.bounty.refunded.description"
      defaultMessage="The funds were returned to the sponsors because nobody claimed the bounty after the notice period. This issue can't receive new funding."
    />
  )
}

/** A closed issue: why it can't be funded or solved anymore (e.g. refunded after going unclaimed). */
const IssueClosedAlert = ({ reason, context, amount }: IssueClosedAlertProps) => (
  <CustomAlert
    completed
    severity="info"
    icon={
      reason === 'refunded' && context === 'bounty' ? (
        <RefundIcon fontSize="small" />
      ) : (
        <LockIcon fontSize="small" />
      )
    }
    elevation={0}
  >
    <AlertTitle sx={{ fontSize: 13.5, fontWeight: 500, mb: 0 }}>
      {title(reason, context)}
    </AlertTitle>
    <span style={{ fontSize: 12.5, lineHeight: 1.45 }}>{description(reason, context, amount)}</span>
  </CustomAlert>
)

export default IssueClosedAlert
