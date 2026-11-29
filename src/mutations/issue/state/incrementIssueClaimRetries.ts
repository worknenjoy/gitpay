import Models from '../../../models'

const models = Models as any

/**
 * Records one claim notice (contributor on Gitpay): bumps `claim_retries` and stamps
 * `claim_first_notified_at` on the first one, which starts the refund window.
 */
export const incrementIssueClaimRetries = async (issueId: number) => {
  const issue = await models.Task.findByPk(issueId)

  if (!issue) {
    throw new Error(`Issue with id ${issueId} not found`)
  }

  const currentRetries = issue.claim_retries ?? 0
  await issue.update({
    claim_retries: currentRetries + 1,
    ...(issue.claim_first_notified_at ? {} : { claim_first_notified_at: new Date() })
  })
  await issue.reload()
  return issue
}
