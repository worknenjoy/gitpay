import url from 'url'
import { GithubConnect } from '../../../client/provider/github'

export const getIssueTimeline = async (issueUrl: string) => {
  const splitIssueUrl = url.parse(issueUrl).path?.split('/')
  const owner = splitIssueUrl ? splitIssueUrl[1] : ''
  const repo = splitIssueUrl ? splitIssueUrl[2] : ''
  const issueNumber = splitIssueUrl ? splitIssueUrl[4] : ''

  if (!owner || !repo || !issueNumber) {
    throw new Error('Invalid GitHub issue URL')
  }
  // GitHub returns 30 events by default; busy issues could push the PR event off the first page
  const issueUrlFormatted = `https://api.github.com/repos/${owner}/${repo}/issues/${issueNumber}/timeline?per_page=100`
  const issueTimeline = await GithubConnect({ uri: issueUrlFormatted })
  return issueTimeline
}
