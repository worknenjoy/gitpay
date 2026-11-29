import Models from '../../../models'

const models = Models as any

/**
 * Records one invite notice (contributor not on Gitpay): bumps `invite_retries` and stamps
 * `invite_first_notified_at` on the first one, which starts the refund window.
 */
export const incrementIssueInviteRetries = async (issueId: number) => {
  const issue = await models.Task.findByPk(issueId)

  if (!issue) {
    throw new Error(`Issue with id ${issueId} not found`)
  }

  const currentRetries = issue.invite_retries ?? 0
  await issue.update({
    invite_retries: currentRetries + 1,
    ...(issue.invite_first_notified_at ? {} : { invite_first_notified_at: new Date() })
  })
  await issue.reload()
  return issue
}
