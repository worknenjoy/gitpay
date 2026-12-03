import api from '../consts'
import Auth from '../modules/auth'
import axios from 'axios'
import { validToken } from './helpers'
import { addNotification } from './notificationActions'

const CREATE_TASK_REQUESTED = 'CREATE_TASK_REQUESTED'
const CREATE_TASK_SUCCESS = 'CREATE_TASK_SUCCESS'
const CREATE_TASK_ERROR = 'CREATE_TASK_ERROR'

const UPDATE_TASK_REQUESTED = 'UPDATE_TASK_REQUESTED'
const UPDATE_TASK_SUCCESS = 'UPDATE_TASK_SUCCESS'
const UPDATE_TASK_ERROR = 'UPDATE_TASK_ERROR'

const DELETE_TASK_REQUESTED = 'DELETE_TASK_REQUESTED'
const DELETE_TASK_SUCCESS = 'DELETE_TASK_SUCCESS'
const DELETE_TASK_ERROR = 'DELETE_TASK_ERROR'

const MESSAGE_AUTHOR_REQUESTED = 'MESSAGE_AUTHOR_REQUESTED'
const MESSAGE_AUTHOR_SUCCESS = 'MESSAGE_AUTHOR_SUCCESS'
const MESSAGE_AUTHOR_ERROR = 'MESSAGE_AUTHOR_ERROR'

const INVITE_TASK_REQUESTED = 'INVITE_TASK_REQUESTED'
const INVITE_TASK_SUCCESS = 'INVITE_TASK_SUCCESS'
const INVITE_TASK_ERROR = 'INVITE_TASK_ERROR'

const FUNDING_INVITE_TASK_REQUESTED = 'FUNDING_INVITE_TASK_REQUESTED'
const FUNDING_INVITE_TASK_SUCCESS = 'FUNDING_INVITE_TASK_SUCCESS'
const FUNDING_INVITE_TASK_ERROR = 'FUNDING_INVITE_TASK_ERROR'

const FETCH_TASK_REQUESTED = 'FETCH_TASK_REQUESTED'
const FETCH_TASK_SUCCESS = 'FETCH_TASK_SUCCESS'
const FETCH_TASK_ERROR = 'FETCH_TASK_ERROR'

const LIST_TASK_REQUESTED = 'LIST_TASK_REQUESTED'
const LIST_TASK_SUCCESS = 'LIST_TASK_SUCCESS'
const LIST_TASK_ERROR = 'LIST_TASK_ERROR'

const LIST_MAINTAINER_TASK_REQUESTED = 'LIST_MAINTAINER_TASK_REQUESTED'
const LIST_MAINTAINER_TASK_SUCCESS = 'LIST_MAINTAINER_TASK_SUCCESS'
const LIST_MAINTAINER_TASK_ERROR = 'LIST_MAINTAINER_TASK_ERROR'

const FILTER_TASK_REQUESTED = 'FILTER_TASK_REQUESTED'
const FILTER_TASK_SUCCESS = 'FILTER_TASK_SUCCESS'

const FILTER_TASK_ORDERS_REQUESTED = 'FILTER_TASK_ORDERS_REQUESTED'
const FILTER_TASK_ORDERS_SUCCESS = 'FILTER_TASK_ORDERS_SUCCESS'

const PAYMENT_TASK_REQUESTED = 'PAYMENT_TASK_REQUESTED'
const PAYMENT_TASK_SUCCESS = 'PAYMENT_TASK_SUCCESS'
const PAYMENT_TASK_ERROR = 'PAYMENT_TASK_ERROR'

const SYNC_TASK_REQUESTED = 'SYNC_TASK_REQUESTED'
const SYNC_TASK_SUCCESS = 'SYNC_TASK_SUCCESS'
const SYNC_TASK_ERROR = 'SYNC_TASK_ERROR'

const CHANGE_TASK_TAB = 'CHANGE_TASK_TAB'

const REPORT_TASK_REQUESTED = 'REPORT_TASK_REQUESTED'
const REPORT_TASK_SUCCESS = 'REPORT_TASK_SUCCESS'
const REPORT_TASK_ERROR = 'REPORT_TASK_ERROR'

const CLAIM_TASK_REQUESTED = 'CLAIM_TASK_REQUESTED'
const CLAIM_TASK_SUCCESS = 'CLAIM_TASK_SUCCESS'
const CLAIM_TASK_ERROR = 'CLAIM_TASK_ERROR'

const TRANSFER_TASK_REQUESTED = 'TRANSFER_TASK_REQUESTED'
const TRANSFER_TASK_SUCCESS = 'TRANSFER_TASK_SUCCESS'
const TRANSFER_TASK_ERROR = 'TRANSFER_TASK_ERROR'

const VALIDATION_ERRORS = {
  'url must be unique': 'actions.task.create.validation.url',
  'Not Found': 'actions.task.create.validation.invalid'
}

export const privateImportUrl = (issueUrl) =>
  `${api.API_URL}/authorize/github/private/?url=${encodeURIComponent(
    issueUrl
  )}&token=${Auth.getToken()}`

const ERROR_CODES = {
  StatusCodeError: 'actions.task.issues.error.notfound'
}

/*
 * Task create
 */

const createTaskRequested = () => {
  return { type: CREATE_TASK_REQUESTED, completed: false }
}

const createTaskSuccess = () => {
  return { type: CREATE_TASK_SUCCESS, completed: true }
}

const createTaskError = (error) => {
  return { type: CREATE_TASK_ERROR, completed: true, error: error }
}

/*
 * Task update
 */

const updateTaskRequested = () => {
  return { type: UPDATE_TASK_REQUESTED, completed: false }
}

const updateTaskSuccess = () => {
  return { type: UPDATE_TASK_SUCCESS, completed: true }
}

const updateTaskError = (error) => {
  return { type: UPDATE_TASK_ERROR, completed: true, error: error }
}

/*
 *  Task message to author
 */

const messageAuthorRequested = () => {
  return { type: MESSAGE_AUTHOR_REQUESTED, completed: false }
}

const messageAuthorSuccess = () => {
  return { type: MESSAGE_AUTHOR_SUCCESS, completed: true }
}

const messageAuthorError = (error) => {
  return { type: MESSAGE_AUTHOR_ERROR, completed: true, error }
}

/*
 *  Task invite
 */

const inviteTaskRequested = () => {
  return { type: INVITE_TASK_REQUESTED, completed: false }
}

const inviteTaskSuccess = () => {
  return { type: INVITE_TASK_SUCCESS, completed: true }
}

const inviteTaskError = (error) => {
  return { type: UPDATE_TASK_ERROR, completed: true, error }
}

/*
 *  Task funding
 */

const fundingInviteTaskRequested = () => {
  return { type: FUNDING_INVITE_TASK_REQUESTED, completed: false }
}

const fundingInviteTaskSuccess = () => {
  return { type: FUNDING_INVITE_TASK_SUCCESS, completed: true }
}

const fundingInviteTaskError = (error) => {
  return { type: UPDATE_TASK_ERROR, completed: true, error }
}

/*
 * Task list
 */

const listTaskRequested = () => {
  return { type: LIST_TASK_REQUESTED, completed: false }
}

const listTaskSuccess = (tasks, totalCount = null) => {
  return { type: LIST_TASK_SUCCESS, completed: true, data: tasks.data, totalCount }
}

const listTaskError = (error) => {
  return { type: LIST_TASK_ERROR, completed: true, error: error }
}

/*
 * Task delete
 */

const deleteTaskRequested = () => {
  return { type: DELETE_TASK_REQUESTED, completed: false }
}

const deleteTaskSuccess = () => {
  return { type: DELETE_TASK_SUCCESS, completed: true }
}

const deleteTaskError = (error) => {
  return { type: DELETE_TASK_ERROR, completed: true, error: error }
}
/*
 * Tasks filter
 */

const filterTaskRequested = () => {
  return { type: FILTER_TASK_REQUESTED, completed: false, data: {} }
}

const filterTaskSuccess = (filteredTasks, filter, value, additional) => {
  return {
    type: FILTER_TASK_SUCCESS,
    completed: true,
    data: filteredTasks,
    filterType: filter,
    filterValue: value,
    filterAdditional: additional
  }
}

/*
 * Task order filter
 */

const filterTaskOrdersRequested = () => {
  return { type: FILTER_TASK_ORDERS_REQUESTED, completed: false }
}

const filterTaskOrdersSuccess = (task, filter) => {
  return {
    type: FILTER_TASK_ORDERS_SUCCESS,
    completed: true,
    data: task.data,
    filterOrdersBy: filter
  }
}

/*
 * Task fetch
 */

const fetchTaskRequested = () => {
  return { type: FETCH_TASK_REQUESTED, completed: false, data: {} }
}

const fetchTaskSuccess = (task) => {
  return { type: FETCH_TASK_SUCCESS, completed: true, data: task.data }
}

const fetchTaskError = (error) => {
  return { type: FETCH_TASK_ERROR, completed: true, error: error }
}

/*
 * Task payment
 */

const paymentTaskRequested = () => {
  return { type: PAYMENT_TASK_REQUESTED, completed: false }
}

const paymentTaskSuccess = (payment) => {
  return { type: PAYMENT_TASK_SUCCESS, completed: true }
}

const paymentTaskError = (error) => {
  return { type: CREATE_TASK_ERROR, completed: true, error: error }
}

const changeTaskTab = (tab) => {
  return { type: CHANGE_TASK_TAB, tab: tab }
}

/*
 * Task sync
 */

const syncTaskRequested = () => {
  return { type: SYNC_TASK_REQUESTED, completed: false, data: {} }
}

const syncTaskSuccess = (values) => {
  return { type: SYNC_TASK_SUCCESS, completed: true, values: values }
}

const syncTaskError = (error) => {
  return { type: SYNC_TASK_ERROR, completed: true, error: error }
}

/*
 * Task Report
 */

const reportTaskRequested = () => {
  return { type: REPORT_TASK_REQUESTED, completed: false }
}

const reportTaskSuccess = () => {
  return { type: REPORT_TASK_SUCCESS, completed: true }
}

const reportTaskError = (error) => {
  return { type: REPORT_TASK_ERROR, completed: true, error: error }
}

const createTask = (task, history) => {
  validToken()
  return (dispatch) => {
    dispatch(createTaskRequested())
    axios
      .post(api.API_URL + '/tasks/create', task)
      .then((response) => {
        if (response.data && response.data.errors) {
          const firstError = response.data.errors[0].message
          if (firstError === 'url must be unique') {
            dispatch(
              addNotification(
                VALIDATION_ERRORS[firstError],
                { severity: 'error' },
                `/#/task/${response.data.id}`
              )
            )
          }
          if (firstError === 'Not Found') {
            dispatch(addNotification(VALIDATION_ERRORS[firstError], { severity: 'error' }))
          }
          return dispatch(createTaskError(response.data.errors))
        }
        if (response.data && response.data.error) {
          dispatch(addNotification(ERROR_CODES[response.data.name], { severity: 'error' }))
          return dispatch(createTaskError(JSON.parse(response.data.error)))
        }
        // Only a created issue has an id. Anything else (e.g. `false` or `{}`) used to be
        // reported as "imported" and opened /task/undefined, where "Add bounty" still worked.
        if (!response.data || !response.data.id) {
          dispatch(addNotification('actions.task.issues.error.notfound', { severity: 'error' }))
          return dispatch(createTaskError({ message: 'task_create_without_id' }))
        }
        dispatch(createTaskSuccess())
        dispatch(addNotification('actions.issue.import.notification.success'))
        history.push(`/task/${response.data.id}`)
        return dispatch(fetchTask(response.data.id))
      })
      .catch((error) => {
        // Not a link to a single issue (e.g. a repository). Stay where the user is;
        // the import dialogs already explain this inline before sending the request.
        if (error.response && error.response.status === 400) {
          dispatch(addNotification('actions.task.issues.error.notfound', { severity: 'error' }))
          return dispatch(createTaskError(error))
        }
        if (error.response && error.response.status === 401) {
          dispatch(addNotification('actions.task.create.auth.error', { severity: 'error' }))
          return dispatch(createTaskError(error))
        }
        // The API can't read the issue without GitHub access (private repo):
        // continue with the private-repo import, which asks the user to sign in to GitHub.
        if (
          error.response &&
          error.response.status === 403 &&
          error.response.data &&
          error.response.data.error === 'GITHUB_ACCESS_REQUIRED'
        ) {
          dispatch(createTaskError(error))
          window.location.href = privateImportUrl(task.url)
          return
        }
        if (
          error.response &&
          error.response.status === 403 &&
          error.response.data.error === 'API rate limit exceeded'
        ) {
          dispatch(addNotification('actions.task.create.validation.limit', { severity: 'error' }))
          return dispatch(createTaskError(error))
        }
        dispatch(addNotification('actions.task.create.notification.error', { severity: 'error' }))
        return dispatch(createTaskError(error))
      })
  }
}

const updateTask = (task) => {
  return (dispatch) => {
    dispatch(updateTaskRequested())
    return axios
      .put(api.API_URL + '/tasks/update', task)
      .then((response) => {
        const task = response.data
        /* TODO: REVIEW THIS LOGIC TO HANLDE UPDATE WITH ORDERS
        if (task?.Orders?.[0]?.id) {
          dispatch(addNotification('actions.task.payment.notification.success'))
          dispatch(syncTask(task.id))
          dispatch(updateTaskSuccess())
        }
        else if (task.Offer) {
          dispatch(
            addNotification('actions.task.interested.notification.success')
          )
          dispatch(updateTaskSuccess())
        }
        else {
          dispatch(addNotification('actions.task.update.notification.success'))
          dispatch(updateTaskSuccess())
        }*/
        if (task.id) {
          dispatch(addNotification('actions.task.update.notification.success'))
          dispatch(updateTaskSuccess())
          dispatch(syncTask(task.id))
          return dispatch(fetchTask(task.id))
        } else {
          dispatch(addNotification('actions.task.update.notification.error', { severity: 'error' }))
          return dispatch(updateTaskError({ message: 'actions.task.update.unavailable' }))
        }
      })
      .catch((error) => {
        const errorResponse = error?.response?.data
        if (errorResponse?.type === 'StripeCardError') {
          dispatch(
            addNotification(
              'actions.task.payment.notification.error',
              { severity: 'error' },
              `. ${errorResponse.message}`
            )
          )
          dispatch(changeTaskTab(1))
          return dispatch(updateTaskError(errorResponse))
        }
        // The API can't read the issue without GitHub access (private repo):
        // continue with the private-repo import, which asks the user to sign in to GitHub.
        if (
          error.response &&
          error.response.status === 403 &&
          error.response.data &&
          error.response.data.error === 'GITHUB_ACCESS_REQUIRED'
        ) {
          dispatch(createTaskError(error))
          window.location.href = privateImportUrl(task.url)
          return
        }
        if (
          error.response &&
          error.response.status === 403 &&
          error.response.data.error === 'API rate limit exceeded'
        ) {
          dispatch(addNotification('actions.task.create.validation.limit', { severity: 'error' }))
          return dispatch(updateTaskError(error.response.data.error))
        }
        dispatch(addNotification('actions.task.update.notification.error', { severity: 'error' }))
        return dispatch(fetchTask(task.id))
      })
  }
}

const deleteTask = (task) => {
  validToken()
  return (dispatch) => {
    dispatch(deleteTaskRequested())
    return axios
      .delete(api.API_URL + `/tasks/delete/${task.id}`, task)
      .then((response) => {
        dispatch(addNotification('actions.task.delete.notification.success'))
        return dispatch(deleteTaskSuccess())
      })
      .catch((error) => {
        // network failures and timeouts have no response, and some responses have no body
        const errorMessage = error?.response?.data?.error || error
        if (error.response && error.response.status === 403) {
          dispatch(addNotification('actions.task.delete.auth.error', { severity: 'error' }))
          return dispatch(deleteTaskError(error))
        }
        if (
          error.response &&
          error.response.status === 500 &&
          errorMessage === 'CANNOT_DELETE_ISSUE_WITH_ORDERS_ASSOCIATED'
        ) {
          dispatch(
            addNotification('actions.task.delete.notification.error.associated.orders', {
              severity: 'error'
            })
          )
          return dispatch(deleteTaskError(errorMessage))
        }
        dispatch(addNotification('actions.task.delete.notification.error', { severity: 'error' }))
        return dispatch(deleteTaskError(errorMessage))
      })
  }
}

const listTasks = ({
  organizationId,
  projectId,
  userId,
  status,
  labelIds,
  languageIds,
  page,
  limit,
  hasBounty,
  sortBy,
  sortDirection,
  assignedTo,
  interestedUserId,
  supportedByUserId
} = {}) => {
  validToken()
  return (dispatch) => {
    dispatch(listTaskRequested())
    const params = {
      organizationId,
      projectId,
      userId,
      status,
      labelIds,
      languageIds,
      ...(limit != null && { limit, page: page ?? 0 }),
      ...(hasBounty != null && { hasBounty }),
      ...(sortBy != null && { sortBy, sortDirection }),
      ...(assignedTo != null && { assignedTo }),
      ...(interestedUserId != null && { interestedUserId }),
      ...(supportedByUserId != null && { supportedByUserId })
    }
    return axios
      .get(api.API_URL + '/tasks/list', { params })
      .then((response) => {
        // Detect paginated response: { data: [], totalCount: N }
        if (
          response.data &&
          typeof response.data === 'object' &&
          !Array.isArray(response.data) &&
          'totalCount' in response.data
        ) {
          return dispatch(listTaskSuccess({ data: response.data.data }, response.data.totalCount))
        }
        return dispatch(listTaskSuccess(response))
      })
      .catch((error) => {
        return dispatch(listTaskError(error))
      })
  }
}

// A separate list (and reducer slice) from `tasks`/`listTasks` on purpose — the private
// combined multi-role dashboard fetches a Contributor's assigned issues and a Maintainer's
// created-by-me issues at the same time, and both can't write into the one `tasks` slice
// without one silently clobbering the other's data.
const listMaintainerTasks = (params = {}) => {
  validToken()
  return (dispatch) => {
    dispatch({ type: LIST_MAINTAINER_TASK_REQUESTED, completed: false })
    const {
      organizationId,
      projectId,
      userId,
      status,
      labelIds,
      languageIds,
      page,
      limit,
      hasBounty,
      sortBy,
      sortDirection
    } = params
    return axios
      .get(api.API_URL + '/tasks/list', {
        params: {
          organizationId,
          projectId,
          userId,
          status,
          labelIds,
          languageIds,
          ...(limit != null && { limit, page: page ?? 0 }),
          ...(hasBounty != null && { hasBounty }),
          ...(sortBy != null && { sortBy, sortDirection })
        }
      })
      .then((response) => {
        // Detect paginated response: { data: [], totalCount: N } — same shape /tasks/list
        // returns for listTasks when a limit is passed.
        const data =
          response.data &&
          typeof response.data === 'object' &&
          !Array.isArray(response.data) &&
          'totalCount' in response.data
            ? response.data.data
            : response.data
        return dispatch({
          type: LIST_MAINTAINER_TASK_SUCCESS,
          completed: true,
          data
        })
      })
      .catch((error) => {
        return dispatch({ type: LIST_MAINTAINER_TASK_ERROR, completed: true, error })
      })
  }
}

const LIST_MAINTAINER_OPEN_BOUNTIES_REQUESTED = 'LIST_MAINTAINER_OPEN_BOUNTIES_REQUESTED'
const LIST_MAINTAINER_OPEN_BOUNTIES_SUCCESS = 'LIST_MAINTAINER_OPEN_BOUNTIES_SUCCESS'
const LIST_MAINTAINER_OPEN_BOUNTIES_ERROR = 'LIST_MAINTAINER_OPEN_BOUNTIES_ERROR'

// A separate list (and reducer slice) from `tasks`/`listTasks` on purpose —
// the Maintainer profile's "open bounties across my projects" and a
// Contributor's own issues are two different lists that can both be visible
// at once (the combined multi-role profile), so they can't share one slice.
const listMaintainerOpenBounties = (organizationId) => {
  return (dispatch) => {
    dispatch({ type: LIST_MAINTAINER_OPEN_BOUNTIES_REQUESTED, completed: false })
    return axios
      .get(api.API_URL + '/tasks/list', { params: { organizationId, status: 'open' } })
      .then((response) => {
        return dispatch({
          type: LIST_MAINTAINER_OPEN_BOUNTIES_SUCCESS,
          completed: true,
          data: response.data
        })
      })
      .catch((error) => {
        return dispatch({ type: LIST_MAINTAINER_OPEN_BOUNTIES_ERROR, completed: true, error })
      })
  }
}

const LIST_FUNDING_BOUNTIES_REQUESTED = 'LIST_FUNDING_BOUNTIES_REQUESTED'
const LIST_FUNDING_BOUNTIES_SUCCESS = 'LIST_FUNDING_BOUNTIES_SUCCESS'
const LIST_FUNDING_BOUNTIES_ERROR = 'LIST_FUNDING_BOUNTIES_ERROR'

// Same reasoning as `listMaintainerOpenBounties` — its own slice so a
// Funding tab can sit alongside Contributor/Maintainer/Provider in the
// combined profile without clobbering their task lists.
const listFundingBounties = (userId) => {
  return (dispatch) => {
    dispatch({ type: LIST_FUNDING_BOUNTIES_REQUESTED, completed: false })
    return axios
      .get(api.API_URL + '/tasks/list', { params: { supportedByUserId: userId } })
      .then((response) => {
        return dispatch({
          type: LIST_FUNDING_BOUNTIES_SUCCESS,
          completed: true,
          data: response.data
        })
      })
      .catch((error) => {
        return dispatch({ type: LIST_FUNDING_BOUNTIES_ERROR, completed: true, error })
      })
  }
}

const filterTasks = (key = 'all', value, additional) => {
  return (dispatch, getState) => {
    const tasks = getState().tasks.data
    dispatch(filterTaskRequested())
    let filteredTasks
    if (key === 'status') {
      filteredTasks = tasks.filter((task) => task.status === value)
    } else if (key === 'issuesWithBounties') {
      filteredTasks = tasks.filter((task) => parseFloat(task.value) > 0)
    } else if (key === 'contribution') {
      filteredTasks = tasks.filter((task) => parseFloat(task.value) === 0)
    } else {
      filteredTasks = tasks
    }
    dispatch(filterTaskSuccess(filteredTasks, key, value, additional))
    return filteredTasks
  }
}

const filterTaskOrders = (filter = {}) => {
  return (dispatch, getState) => {
    const task = getState().task
    dispatch(filterTaskOrdersRequested())
    return dispatch(filterTaskOrdersSuccess(task, filter))
  }
}

const fetchTask = (taskId) => {
  validToken()
  return (dispatch) => {
    dispatch(fetchTaskRequested())
    axios
      .get(api.API_URL + `/tasks/fetch/${taskId}`)
      .then((task) => {
        if (task.data) {
          return dispatch(fetchTaskSuccess(task))
        }
        // The API answers a missing issue with 200 + `false`: treat it as not found so the
        // issue page can redirect to /404 instead of rendering an empty, payable layout.
        return dispatch(
          fetchTaskError({ message: 'actions.task.fetch.unavailable', notFound: true, taskId })
        )
      })
      .catch((e) => {
        if (e?.response?.status === 404) {
          return dispatch(
            fetchTaskError({ message: 'actions.task.fetch.unavailable', notFound: true, taskId })
          )
        }
        dispatch(addNotification('actions.task.fetch.other.error', { severity: 'error' }))
        dispatch(fetchTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible to fetch issue')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

/* Transfer Task */

const transferTaskRequested = () => {
  return { type: TRANSFER_TASK_REQUESTED, completed: false }
}

const transferTaskSuccess = (task) => {
  return { type: TRANSFER_TASK_SUCCESS, completed: true, data: task.data }
}

const transferTaskError = (error) => {
  return { type: TRANSFER_TASK_ERROR, completed: true, error: error }
}

const transferTask = (taskId) => {
  return (dispatch) => {
    dispatch(transferTaskRequested())
    axios
      .post(api.API_URL + `/transfers/create`, {
        taskId
      })
      .then((transfer) => {
        if (transfer.data) {
          if (transfer.data.error) {
            return dispatch(addNotification(transfer.data.error, { severity: 'error' }))
          }
          dispatch(addNotification('actions.task.transfer.success'))
          dispatch(transferTaskSuccess(transfer))
          return dispatch(fetchTask(taskId))
        }
        return dispatch(transferTaskError({ message: 'actions.task.transfer.unavailable' }))
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.transfer.other.error', { severity: 'error' }))
        dispatch(transferTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible to transfer issue')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

const paymentTask = (taskId, value) => {
  return (dispatch, getState) => {
    dispatch(paymentTaskRequested())
    axios
      .post(`${api.API_URL}/tasks/payments/`, {
        taskId: taskId,
        value: value
      })
      .then((payment) => {
        if (payment.data.error) {
          if (payment.data.error.code === 'balance_insufficient') {
            dispatch(addNotification('actions.task.payment.balance.error', { severity: 'error' }))
          } else {
            dispatch(
              addNotification('actions.task.payment.balance.other.error', { severity: 'error' })
            )
          }
        } else {
          dispatch(addNotification('actions.task.payment.transfer.sucess'))
        }
        dispatch(paymentTaskSuccess(payment))
        return dispatch(fetchTask(taskId))
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.payment.error.send', { severity: 'error' }))
        dispatch(paymentTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible to pay task')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

const inviteTask = (id, email, message, user) => {
  validToken()
  return (dispatch) => {
    const name = user.name
    dispatch(inviteTaskRequested())
    axios
      .post(api.API_URL + `/tasks/${id}/invite/`, {
        email,
        message,
        name
      })
      .then((task) => {
        if (task.status === 200) {
          dispatch(addNotification('actions.task.invite.success'))
          return dispatch(inviteTaskSuccess())
        }
        dispatch(addNotification('actions.task.invite.error', { severity: 'error' }))
        return dispatch(
          inviteTaskError({
            error: {
              type: 'task_invite_failed'
            }
          })
        )
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.invite.error', { severity: 'error' }))
        dispatch(inviteTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible send invite')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

const messageAuthor = (userId, taskId, message) => {
  return (dispatch) => {
    dispatch(messageAuthorRequested())
    return axios
      .post(api.API_URL + `/tasks/${taskId}/message/author/`, {
        userId,
        message
      })
      .then((task) => {
        if (task.status === 200) {
          dispatch(addNotification('actions.task.message.author.success'))
          return dispatch(messageAuthorSuccess())
        }
        dispatch(addNotification('actions.task.message.author.error', { severity: 'error' }))
        return dispatch(messageAuthorError({ code: task.status }))
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.message.author.error', { severity: 'error' }))
        dispatch(inviteTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible send invite')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

const fundingInviteTask = (id, email, comment, suggestedValue, suggestedDate, user) => {
  validToken()
  return (dispatch) => {
    const username = user.name
    dispatch(fundingInviteTaskRequested())
    return axios
      .post(api.API_URL + `/tasks/${id}/funding/`, {
        email,
        comment,
        suggestedValue,
        suggestedDate,
        username
      })
      .then((task) => {
        if (task.status === 200) {
          dispatch(addNotification('actions.task.invite.success'))
          return dispatch(fundingInviteTaskSuccess())
        }
        dispatch(addNotification('actions.task.invite.error', { severity: 'error' }))
        return dispatch(
          fundingInviteTaskError({
            error: {
              type: 'task_invite_failed'
            }
          })
        )
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.invite.error', { severity: 'error' }))
        return dispatch(fundingInviteTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible send invite')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

const syncTask = (taskId) => {
  return (dispatch) => {
    dispatch(syncTaskRequested())
    axios
      .get(api.API_URL + `/tasks/${taskId}/sync/value`)
      .then((task) => {
        if (task.data) {
          return dispatch(syncTaskSuccess(task.data))
        }
        return dispatch(
          syncTaskError({
            error: {
              type: 'task_sync_failed'
            }
          })
        )
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.fetch.other.error', { severity: 'error' }))
        dispatch(syncTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible to fetch issue')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

const reportTask = (task, reason) => {
  validToken()
  return (dispatch) => {
    dispatch(reportTaskRequested())
    return axios
      .post(api.API_URL + `/tasks/${task.id}/report`, {
        task,
        reason,
        baseUrl: api.API_URL
      })
      .then((task) => {
        if (task.status === 200) {
          dispatch(addNotification('actions.task.report.success'))
          return dispatch(reportTaskSuccess())
        }
        dispatch(addNotification('actions.task.report.error', { severity: 'error' }))
        return dispatch(
          reportTaskError({
            error: {
              type: 'task_report_failed'
            }
          })
        )
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.report.error', { severity: 'error' }))
        dispatch(reportTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible to send report')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

/*
 * Task Claim
 */

const requestClaimTaskRequested = () => {
  return { type: CLAIM_TASK_REQUESTED, completed: false }
}

const requestClaimTaskSuccess = () => {
  return { type: CLAIM_TASK_SUCCESS, completed: true }
}

const requestClaimTaskError = (error) => {
  return { type: CLAIM_TASK_ERROR, completed: true, error: error }
}

const requestClaimTask = (taskId, userId, comments, isApproved, token, history) => {
  return (dispatch) => {
    dispatch(requestClaimTaskRequested())
    return axios
      .post(api.API_URL + `/tasks/${taskId}/claim`, {
        taskId,
        userId,
        comments,
        isApproved,
        token: token,
        baseUrl: api.API_URL
      })
      .then((task) => {
        if (task.status === 200 && !task.data && !task.data.error) {
          dispatch(addNotification('actions.task.claim.success'))
          if (isApproved) {
            history.push(`/task/${taskId}`)
            return dispatch(fetchTask(taskId))
          }
          return dispatch(requestClaimTaskSuccess())
        }

        if (task.data.error === 'user_is_not_the_owner') {
          dispatch(
            addNotification('actions.task.claim.error.user_is_not_the_owner', { severity: 'error' })
          )
        } else if (task.data.error === 'invalid_provider') {
          dispatch(
            addNotification('actions.task.claim.error.invalid_provider', { severity: 'error' })
          )
        } else {
          dispatch(addNotification('actions.task.claim.error', { severity: 'error' }))
        }
        return dispatch(
          requestClaimTaskError({
            error: {
              type: 'task_claim_failed'
            }
          })
        )
      })
      .catch((e) => {
        dispatch(addNotification('actions.task.claim.error', { severity: 'error' }))
        dispatch(requestClaimTaskError(e))
        // eslint-disable-next-line no-console
        console.error('not possible request claim')
        // eslint-disable-next-line no-console
        console.error(e)
      })
  }
}

export {
  CREATE_TASK_REQUESTED,
  CREATE_TASK_SUCCESS,
  CREATE_TASK_ERROR,
  UPDATE_TASK_REQUESTED,
  UPDATE_TASK_SUCCESS,
  UPDATE_TASK_ERROR,
  DELETE_TASK_REQUESTED,
  DELETE_TASK_SUCCESS,
  DELETE_TASK_ERROR,
  INVITE_TASK_REQUESTED,
  INVITE_TASK_SUCCESS,
  INVITE_TASK_ERROR,
  MESSAGE_AUTHOR_REQUESTED,
  MESSAGE_AUTHOR_SUCCESS,
  MESSAGE_AUTHOR_ERROR,
  FUNDING_INVITE_TASK_REQUESTED,
  FUNDING_INVITE_TASK_SUCCESS,
  FUNDING_INVITE_TASK_ERROR,
  FETCH_TASK_REQUESTED,
  FETCH_TASK_SUCCESS,
  FETCH_TASK_ERROR,
  LIST_TASK_REQUESTED,
  LIST_TASK_SUCCESS,
  LIST_TASK_ERROR,
  LIST_MAINTAINER_TASK_REQUESTED,
  LIST_MAINTAINER_TASK_SUCCESS,
  LIST_MAINTAINER_TASK_ERROR,
  FILTER_TASK_REQUESTED,
  FILTER_TASK_SUCCESS,
  FILTER_TASK_ORDERS_REQUESTED,
  FILTER_TASK_ORDERS_SUCCESS,
  PAYMENT_TASK_REQUESTED,
  PAYMENT_TASK_SUCCESS,
  PAYMENT_TASK_ERROR,
  SYNC_TASK_REQUESTED,
  SYNC_TASK_SUCCESS,
  SYNC_TASK_ERROR,
  CHANGE_TASK_TAB,
  REPORT_TASK_REQUESTED,
  REPORT_TASK_SUCCESS,
  REPORT_TASK_ERROR,
  CLAIM_TASK_REQUESTED,
  CLAIM_TASK_SUCCESS,
  CLAIM_TASK_ERROR,
  LIST_MAINTAINER_OPEN_BOUNTIES_REQUESTED,
  LIST_MAINTAINER_OPEN_BOUNTIES_SUCCESS,
  LIST_MAINTAINER_OPEN_BOUNTIES_ERROR,
  LIST_FUNDING_BOUNTIES_REQUESTED,
  LIST_FUNDING_BOUNTIES_SUCCESS,
  LIST_FUNDING_BOUNTIES_ERROR,
  addNotification,
  createTask,
  fetchTask,
  listTasks,
  listTaskSuccess,
  listMaintainerTasks,
  listMaintainerOpenBounties,
  listFundingBounties,
  filterTasks,
  filterTaskOrders,
  updateTask,
  deleteTask,
  paymentTask,
  syncTask,
  inviteTask,
  messageAuthorRequested,
  messageAuthorSuccess,
  messageAuthorError,
  messageAuthor,
  fundingInviteTask,
  changeTaskTab,
  reportTask,
  requestClaimTask,
  transferTask
}
