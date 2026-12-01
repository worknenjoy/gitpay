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

  const task = rest.task
  useEffect(() => {
    if (task?.completed && task?.notFound) {
      history.replace({ pathname: '/404', state: { reason: 'issue' } })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task?.completed, task?.notFound])

  if (task?.notFound) return null

  return <IssuePrivatePageComponent {...rest} fetchTask={fetchTask} syncTask={syncTask} />
}

export default IssuePrivatePage
