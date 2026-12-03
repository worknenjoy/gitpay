import configureMockStore from 'redux-mock-store'
import { thunk } from 'redux-thunk'
import moxios from 'moxios'
import {
  listMaintainerOpenBounties,
  LIST_MAINTAINER_OPEN_BOUNTIES_REQUESTED,
  LIST_MAINTAINER_OPEN_BOUNTIES_SUCCESS,
  LIST_MAINTAINER_OPEN_BOUNTIES_ERROR,
  listFundingBounties,
  LIST_FUNDING_BOUNTIES_REQUESTED,
  LIST_FUNDING_BOUNTIES_SUCCESS,
  LIST_FUNDING_BOUNTIES_ERROR,
  fetchTask,
  createTask,
  privateImportUrl,
  CREATE_TASK_ERROR,
  FETCH_TASK_REQUESTED,
  FETCH_TASK_SUCCESS,
  FETCH_TASK_ERROR
} from './taskActions'
import { task as taskReducer } from '../reducers/taskReducer'

const mockStore = configureMockStore([thunk])

// Only `listMaintainerOpenBounties` is covered here — it's the new action
// introduced for the Maintainer profile; the rest of this file's actions
// (listTasks, etc.) have no existing test coverage and are out of scope.
describe('listMaintainerOpenBounties', () => {
  beforeEach(() => {
    moxios.install()
  })

  afterEach(() => {
    moxios.uninstall()
  })

  it('requests open bounties scoped to the given organizationId and dispatches REQUESTED then SUCCESS', (done) => {
    const store = mockStore({})
    const bounties = [
      { id: 1, title: 'Server side rendering for /explore', status: 'open', value: 200 }
    ]

    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      expect(request.url).toContain('/tasks/list')
      expect(request.config.params).toEqual({ organizationId: 9, status: 'open' })
      request
        .respondWith({
          status: 200,
          response: bounties
        })
        .then(() => {
          const actions = store.getActions()
          expect(actions[0]).toEqual({
            type: LIST_MAINTAINER_OPEN_BOUNTIES_REQUESTED,
            completed: false
          })
          expect(actions[1]).toEqual({
            type: LIST_MAINTAINER_OPEN_BOUNTIES_SUCCESS,
            completed: true,
            data: bounties
          })
          done()
        })
    })

    store.dispatch(listMaintainerOpenBounties(9))
  })

  it('dispatches REQUESTED then ERROR when the request fails', (done) => {
    const store = mockStore({})

    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({ status: 500, response: { message: 'boom' } }).then(() => {
        const actions = store.getActions()
        expect(actions[0].type).toBe(LIST_MAINTAINER_OPEN_BOUNTIES_REQUESTED)
        expect(actions[1].type).toBe(LIST_MAINTAINER_OPEN_BOUNTIES_ERROR)
        done()
      })
    })

    store.dispatch(listMaintainerOpenBounties(9))
  })
})

describe('listFundingBounties', () => {
  beforeEach(() => {
    moxios.install()
  })

  afterEach(() => {
    moxios.uninstall()
  })

  it('requests bounties supported by the given userId and dispatches REQUESTED then SUCCESS', (done) => {
    const store = mockStore({})
    const bounties = [
      { id: 1, title: 'Type inference on nested routers', status: 'paid', value: 300 }
    ]

    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      expect(request.url).toContain('/tasks/list')
      expect(request.config.params).toEqual({ supportedByUserId: 7 })
      request
        .respondWith({
          status: 200,
          response: bounties
        })
        .then(() => {
          const actions = store.getActions()
          expect(actions[0]).toEqual({
            type: LIST_FUNDING_BOUNTIES_REQUESTED,
            completed: false
          })
          expect(actions[1]).toEqual({
            type: LIST_FUNDING_BOUNTIES_SUCCESS,
            completed: true,
            data: bounties
          })
          done()
        })
    })

    store.dispatch(listFundingBounties(7))
  })

  it('dispatches REQUESTED then ERROR when the request fails', (done) => {
    const store = mockStore({})

    moxios.wait(() => {
      const request = moxios.requests.mostRecent()
      request.respondWith({ status: 500, response: { message: 'boom' } }).then(() => {
        const actions = store.getActions()
        expect(actions[0].type).toBe(LIST_FUNDING_BOUNTIES_REQUESTED)
        expect(actions[1].type).toBe(LIST_FUNDING_BOUNTIES_ERROR)
        done()
      })
    })

    store.dispatch(listFundingBounties(7))
  })
})

describe('fetchTask not found', () => {
  beforeEach(() => {
    // fetchTask reads the auth token from localStorage, which the node test env lacks
    global.localStorage = { getItem: () => null }
    moxios.install()
  })

  afterEach(() => {
    moxios.uninstall()
    delete global.localStorage
  })

  it('marks the issue as not found when the API answers 200 with `false`', (done) => {
    const store = mockStore({})

    moxios.wait(() => {
      moxios.requests
        .mostRecent()
        .respondWith({ status: 200, response: false })
        .then(() => {
          const actions = store.getActions()
          expect(actions[0].type).toEqual(FETCH_TASK_REQUESTED)
          expect(actions[1]).toEqual({
            type: FETCH_TASK_ERROR,
            completed: true,
            error: { message: 'actions.task.fetch.unavailable', notFound: true, taskId: '1557' }
          })
          done()
        })
    })

    store.dispatch(fetchTask('1557'))
  })

  it('marks the issue as not found on a 404 response, without an error notification', (done) => {
    const store = mockStore({})

    moxios.wait(() => {
      moxios.requests
        .mostRecent()
        .respondWith({ status: 404, response: {} })
        .then(() => {
          const actions = store.getActions()
          expect(actions.map((a) => a.type)).toEqual([FETCH_TASK_REQUESTED, FETCH_TASK_ERROR])
          expect(actions[1].error).toMatchObject({ notFound: true, taskId: '42' })
          done()
        })
    })

    store.dispatch(fetchTask('42'))
  })
})

describe('task reducer not found state', () => {
  const notFound = {
    type: FETCH_TASK_ERROR,
    completed: true,
    error: { message: 'actions.task.fetch.unavailable', notFound: true, taskId: 7 }
  }

  it('records which issue was not found', () => {
    const state = taskReducer(undefined, notFound)
    expect(state.completed).toBe(true)
    expect(state.notFound).toBe(true)
    expect(state.notFoundId).toBe('7')
  })

  it('clears the flag as soon as the next issue starts loading, so it never shows a 404 while loading', () => {
    const afterNotFound = taskReducer(undefined, notFound)
    const loading = taskReducer(afterNotFound, {
      type: FETCH_TASK_REQUESTED,
      completed: false,
      data: {}
    })
    expect(loading.completed).toBe(false)
    expect(loading.notFound).toBe(false)
    expect(loading.notFoundId).toBe(null)
  })

  it('clears the flag when an issue loads', () => {
    const afterNotFound = taskReducer(undefined, notFound)
    const loaded = taskReducer(afterNotFound, {
      type: FETCH_TASK_SUCCESS,
      completed: true,
      data: { id: 8 }
    })
    expect(loaded.notFound).toBe(false)
    expect(loaded.notFoundId).toBe(null)
  })

  it('does not treat other fetch errors as not found', () => {
    const state = taskReducer(undefined, {
      type: FETCH_TASK_ERROR,
      completed: true,
      error: { message: 'Network Error' }
    })
    expect(state.notFound).toBe(false)
    expect(state.notFoundId).toBe(null)
  })
})

describe('createTask with a link that is not an issue', () => {
  beforeEach(() => {
    global.localStorage = { getItem: () => null }
    moxios.install()
  })

  afterEach(() => {
    moxios.uninstall()
    delete global.localStorage
  })

  const run = (response, done) => {
    const store = mockStore({ intl: { messages: {} } })
    const history = { push: jest.fn() }

    moxios.wait(() => {
      moxios.requests
        .mostRecent()
        .respondWith(response)
        .then(() => {
          const types = store.getActions().map((a) => a.type)
          expect(types).toContain(CREATE_TASK_ERROR)
          expect(types).not.toContain(FETCH_TASK_REQUESTED)
          expect(history.push).not.toHaveBeenCalled()
          done()
        })
    })

    store.dispatch(
      createTask(
        { url: 'https://github.com/claudianus/SuperBlendLuxCore', provider: 'github' },
        history
      )
    )
  }

  it('stays on the page when the API rejects the link with 400', (done) => {
    run({ status: 400, response: { error: 'not_an_issue_url' } }, done)
  })

  it('stays on the page when the API answers without an issue id', (done) => {
    run({ status: 200, response: {} }, done)
  })
})

describe('createTask for an issue in a private repo', () => {
  beforeEach(() => {
    global.localStorage = { getItem: () => 'jwt-token' }
    global.window = { location: { href: '' } }
    moxios.install()
  })

  afterEach(() => {
    moxios.uninstall()
    delete global.localStorage
    delete global.window
  })

  it('builds the private import URL with the issue link and the session token', () => {
    expect(privateImportUrl('https://github.com/o/r/issues/1')).toContain(
      '/authorize/github/private/?url=https%3A%2F%2Fgithub.com%2Fo%2Fr%2Fissues%2F1&token='
    )
  })

  it('continues with the private import instead of showing an error', (done) => {
    const store = mockStore({ intl: { messages: {} } })
    const history = { push: jest.fn() }
    moxios.wait(() => {
      moxios.requests
        .mostRecent()
        .respondWith({ status: 403, response: { error: 'GITHUB_ACCESS_REQUIRED' } })
        .then(() => {
          const actions = store.getActions()
          expect(actions.map((a) => a.type)).toContain(CREATE_TASK_ERROR)
          expect(actions.filter((a) => a.type === 'ADD_NOTIFICATION')).toHaveLength(0)
          expect(history.push).not.toHaveBeenCalled()
          done()
        })
    })
    store.dispatch(
      createTask(
        { url: 'https://github.com/o/r/issues/1', provider: 'github', private: true },
        history
      )
    )
  })
})
