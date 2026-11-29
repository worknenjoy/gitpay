import Models from '../../../models'
import { getIssueTimeline } from '../../provider/github/getIssueTimeline'
import { extractLinkedPullRequests } from './extractLinkedPullRequests'

const models = Models as any

export const findIssueLinkedPullRequest = async (issueId: number) => {
  const issue = await models.Task.findByPk(issueId)
  if (!issue || !issue.url) {
    throw new Error('Issue not found or URL is missing')
  }
  try {
    const githubIssueTimelines = await getIssueTimeline(issue.url)
    return extractLinkedPullRequests(githubIssueTimelines)
  } catch (err) {
    return []
  }
}
