import React, { useEffect } from 'react'
import IssuePrivatePageComponent from 'design-library/pages/private-pages/issue-pages/issue-private-page/issue-private-page'
import { useParams, useHistory } from 'react-router-dom'

const IssuePrivatePage = (props) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { fetchTask, syncTask, account, fetchAccount, ...rest } = props
  const { id } = useParams<{ id: string }>()
  const history = useHistory()

  useEffect(() => {
    if (fetchTask) {
      fetchTask(id)
    }
    if (syncTask) {
      syncTask(id)
    }
  }, [id])

  // Redirect only once this issue's own fetch has finished and the API said it doesn't exist.
  // While loading, the page renders as usual (the sidebar shows its placeholder).
  const task = rest.task
  const issueNotFound =
    Boolean(task?.completed && task?.notFound) && task?.notFoundId === String(id)
  useEffect(() => {
    if (issueNotFound) {
      history.replace({ pathname: '/404', state: { reason: 'issue' } })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [issueNotFound])

  if (issueNotFound) return null

  return <IssuePrivatePageComponent {...rest} fetchTask={fetchTask} syncTask={syncTask} />
}

export default IssuePrivatePage
