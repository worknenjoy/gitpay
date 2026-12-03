import request from 'supertest'
import { expect } from 'chai'
import chai from 'chai'
import api from '../../../src/server'
import Models from '../../../src/models'
import { registerAndLogin, register, login, truncateModels } from '../../helpers'
import { TaskFactory, OrderFactory, AssignFactory, UserFactory } from '../../factories'
import { USER_SENSITIVE_ATTRIBUTES } from '../../../src/queries/user/userSensitiveAttributes'
import nock from 'nock'
import jwt from 'jsonwebtoken'
import secrets from '../../../src/config/secrets'
import spies from 'chai-spies'
import AssignMail from '../../../src/mail/assign'
import TaskMail from '../../../src/mail/task'

import sampleIssue from '../../data/github/github.issue.create'
import getSingleIssue from '../../data/github/github.issue.get'
import getIssueError from '../../data/github/github.issue.error'
import getSingleRepo from '../../data/github/github.repository.get'

const models = Models as any
const agent = request.agent(api)

const privateTaskUrl = 'https://github.com/alexanmtz/festifica/issues/1'
const privateTaskState = (userId: number) =>
  jwt.sign({ userId, url: privateTaskUrl }, process.env.SECRET_PHRASE as string)

const nockAuth = () => {
  nock('https://github.com')
    .persist()
    .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
    .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
    .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
  nock('https://api.github.com')
    .persist()
    .get('/repos/worknenjoy/gitpay/issues/1080')
    .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
    .reply(200, getSingleIssue.issue)

  nock('https://api.github.com')
    .persist()
    .get('/repos/worknenjoy/gitpay')
    .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
    .reply(200, getSingleRepo.repo)

  nock('https://api.github.com')
    .persist()
    .get('/repos/worknenjoy/gitpay/languages')
    .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
    .reply(200, { JavaScript: 100000, HTML: 50000 })
}

const nockAuthLimitExceeded = () => {
  nock('https://github.com')
    .persist()
    .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
    .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
    .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
  nock('https://api.github.com')
    .persist()
    .get('/repos/worknenjoy/gitpay/issues/1080')
    .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
    .reply(403, getIssueError.limitException)

  nock('https://api.github.com')
    .persist()
    .get('/repos/worknenjoy/gitpay')
    .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
    .reply(200, getSingleRepo.repo)
}

const nockAuthInvalidCode = () => {
  nock('https://github.com')
    .persist()
    .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
    .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
    .reply(200, {
      error: 'bad_verification_code',
      error_description: 'The code passed is incorrect or expired.'
    })
}

describe('Task CRUD', () => {
  const createTask = async (authorizationHeader: string, params?: any) => {
    const res = await agent
      .post('/tasks/create/')
      .send(params ? params : { url: 'https://github.com/worknenjoy/truppie/issues/99' })
      .set('Authorization', authorizationHeader)
    return res
  }

  const buildTask = (params: any) => {
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'
    return TaskFactory({
      userId: params.userId,
      url: github_url,
      provider: 'github',
      title: params.title || 'Issue 76!'
    })
  }

  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.User)
    await truncateModels(models.Assign)
    await truncateModels(models.Order)
    await truncateModels(models.Transfer)
  })

  afterEach(async () => {
    nock.cleanAll()
  })

  it('should create a new task with projects and organizations', async () => {
    nockAuth()
    const res = await registerAndLogin(agent)
    const response = await createTask(res.headers.authorization, {
      url: 'https://github.com/worknenjoy/gitpay/issues/1080'
    })

    const { body } = response

    expect(body.url).to.equal('https://github.com/worknenjoy/gitpay/issues/1080')
  })

  it('should give error on update if the task already exists', async () => {
    nockAuth()
    const res = await registerAndLogin(agent)
    await createTask(res.headers.authorization, {
      url: 'https://github.com/worknenjoy/gitpay/issues/1080',
      provider: 'github'
    })

    const response = await createTask(res.headers.authorization, {
      url: 'https://github.com/worknenjoy/gitpay/issues/1080',
      provider: 'github'
    })

    const { body } = response

    expect(body.errors).to.exist
    expect(body.errors[0].message).to.equal('url must be unique')
  })

  it('should not update or leak a task the caller does not own', async () => {
    const owner = await UserFactory({ name: 'Task Owner' })
    const task = await TaskFactory({ userId: owner.id })

    const attacker = await registerAndLogin(agent, { email: 'task_update_attacker@gitpay.me' })

    const res = await agent
      .put('/tasks/update')
      .send({ id: task.id, value: 999, title: 'Hijacked title' })
      .set('Authorization', attacker.headers.authorization)
      .expect(200)

    expect(res.body).to.not.have.property('User')
    expect(res.body.value).to.not.equal('999')

    const unchanged = await models.Task.findByPk(task.id)
    expect(unchanged.dataValues.value).to.equal('100')
    expect(unchanged.dataValues.title).to.equal('Sample Issue')
  })

  it('should let a contributor make an offer on a task owned by someone else', async () => {
    const owner = await UserFactory({ name: 'Task Owner', email: 'offer_owner@gitpay.me' })
    const task = await TaskFactory({ userId: owner.id })

    const contributor = await registerAndLogin(agent, { email: 'offer_contributor@gitpay.me' })
    const contributorId = contributor.body.id

    const res = await agent
      .put('/tasks/update')
      .send({
        id: task.id,
        Offer: { suggestedDate: '2030-01-01', value: 50, learn: false, comment: 'I can do it' }
      })
      .set('Authorization', contributor.headers.authorization)
      .expect(200)

    expect(res.body.id).to.equal(task.id)

    const offers = await models.Offer.findAll({ where: { taskId: task.id } })
    expect(offers).to.have.length(1)
    expect(offers[0].userId).to.equal(contributorId)
    expect(offers[0].comment).to.equal('I can do it')

    const assigns = await models.Assign.findAll({ where: { TaskId: task.id } })
    expect(assigns).to.have.length(1)
    expect(assigns[0].userId).to.equal(contributorId)
  })

  it('should update the same offer instead of duplicating it', async () => {
    const owner = await UserFactory({ name: 'Task Owner', email: 'offer_owner2@gitpay.me' })
    const task = await TaskFactory({ userId: owner.id })
    const contributor = await registerAndLogin(agent, { email: 'offer_contributor2@gitpay.me' })

    for (const comment of ['first', 'second']) {
      await agent
        .put('/tasks/update')
        .send({ id: task.id, Offer: { value: 10, learn: false, comment } })
        .set('Authorization', contributor.headers.authorization)
        .expect(200)
    }

    const offers = await models.Offer.findAll({ where: { taskId: task.id } })
    expect(offers).to.have.length(1)
    expect(offers[0].comment).to.equal('second')
  })

  it('should ignore a spoofed offer user, offer status and task fields sent with an offer', async () => {
    const owner = await UserFactory({ name: 'Task Owner', email: 'offer_owner3@gitpay.me' })
    const victim = await UserFactory({ name: 'Victim', email: 'offer_victim@gitpay.me' })
    const task = await TaskFactory({ userId: owner.id })
    const contributor = await registerAndLogin(agent, { email: 'offer_contributor3@gitpay.me' })

    await agent
      .put('/tasks/update')
      .send({
        id: task.id,
        title: 'Hijacked title',
        value: 999,
        Offer: { userId: victim.id, status: 'accepted', value: 10, learn: false }
      })
      .set('Authorization', contributor.headers.authorization)
      .expect(200)

    const offers = await models.Offer.findAll({ where: { taskId: task.id } })
    expect(offers).to.have.length(1)
    expect(offers[0].userId).to.equal(contributor.body.id)
    expect(offers[0].status).to.not.equal('accepted')

    const unchanged = await models.Task.findByPk(task.id)
    expect(unchanged.dataValues.title).to.equal('Sample Issue')
    expect(unchanged.dataValues.value).to.equal('100')
  })

  it('should give an error on create if the issue build responds with limit exceeded', async () => {
    nockAuthLimitExceeded()
    const res = await registerAndLogin(agent)
    const response = await createTask(res.headers.authorization, {
      url: 'https://github.com/worknenjoy/gitpay/issues/1080',
      provider: 'github'
    })

    const { body } = response

    expect(body.error).to.exist
    expect(body.error).to.contain('API rate limit exceeded')
  })

  it('should ask for GitHub access when the issue is not readable without signing in (private repo)', async () => {
    nock('https://api.github.com')
      .get('/repos/someone/private-repo/issues/3')
      .query(true)
      .reply(404, { message: 'Not Found' })
    const res = await registerAndLogin(agent)
    const response = await createTask(res.headers.authorization, {
      url: 'https://github.com/someone/private-repo/issues/3',
      provider: 'github',
      private: true
    })

    expect(response.status).to.equal(403)
    expect(response.body.error).to.equal('GITHUB_ACCESS_REQUIRED')
    const task = await models.Task.findOne({
      where: { url: 'https://github.com/someone/private-repo/issues/3' }
    })
    expect(task).to.not.exist
  })

  it('should not raise an error on fetch if the issue build responds with limit exceeded', async () => {
    const res = await registerAndLogin(agent)
    const response = await createTask(res.headers.authorization, {
      url: 'https://github.com/worknenjoy/gitpay/issues/1080',
      provider: 'github'
    })

    const { body } = response

    nockAuthLimitExceeded()
    const fetchResponse = await agent.get(`/tasks/fetch/${body.id}`)
    expect(fetchResponse.body).exist
    expect(fetchResponse.body.id).to.equal(body.id)
  })

  it('should try to create an invalid task', async () => {
    const res = await registerAndLogin(agent)
    const taskRes = await agent
      .post('/tasks/create/')
      .send({ url: 'https://github.com/worknenjoy/truppie/issues/test', provider: 'github' })
      .set('Authorization', res.headers.authorization)
      .expect('Content-Type', /json/)
      .expect(400)

    expect(taskRes.statusCode).to.equal(400)
    expect(taskRes.body.error).to.equal('invalid_issue_url')
    expect(await models.Task.count()).to.equal(0)
  })

  it('should reject a repository URL with 400 instead of answering 200 with an empty body', async () => {
    const res = await registerAndLogin(agent)
    const taskRes = await agent
      .post('/tasks/create/')
      .send({ url: 'https://github.com/claudianus/SuperBlendLuxCore', provider: 'github' })
      .set('Authorization', res.headers.authorization)
      .expect('Content-Type', /json/)
      .expect(400)

    expect(taskRes.body).to.deep.equal({
      error: 'not_an_issue_url',
      message: 'Repository URL does not match expected issue pattern'
    })
    expect(await models.Task.count()).to.equal(0)
  })

  xit('should create a new task with one member', async () => {
    const user = await register(agent)
    const res = await login(agent)
    const taskRes = await agent
      .post('/tasks/create/')
      .send({
        url: 'https://github.com/worknenjoy/truppie/issues/99',
        provider: 'github',
        userId: user.body.id
      })
      .set('Authorization', res.headers.authorization)
      .expect('Content-Type', /json/)
      .expect(200)

    expect(taskRes.statusCode).to.equal(200)
    expect(taskRes.body).to.exist
    expect(taskRes.body.url).to.equal('https://github.com/worknenjoy/truppie/issues/99')
  })

  xit('should invite for a task', async () => {
    const res = await registerAndLogin(agent)
    const response = await createTask(res.headers.authorization)
    const { body } = response
    const inviteRes = await agent
      .post(`/tasks/${body.id}/invite/`)
      .send({
        email: 'https://github.com/worknenjoy/truppie/issues/99',
        message: 'a test invite'
      })
      .expect(200)

    expect(inviteRes.statusCode).to.equal(200)
    expect(inviteRes.body).to.exist
  })

  xit('should message user interested to solve an issue', async () => {
    const firstUser = await register(agent, { email: 'firstUser email', password: 'teste' })
    const user = await agent
      .post('/auth/register')
      .send({ email: 'teste_order_declined@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = user.body.id
    const res = await login(agent, { email: 'firstUser email', password: 'teste' })
    const task = await buildTask({
      userId: userId,
      Assigns: [{ userId }]
    })

    const assign = await task.createAssign({ userId: userId })
    chai.use(spies)
    const mailSpySuccess = chai.spy.on(AssignMail, 'messageInterested')

    const messageRes = await agent
      .post(`/tasks/${task.id}/message/`)
      .send({
        interested: assign.id,
        message: 'Hey, are you prepared to work on this?'
      })
      .set('Authorization', res.headers.authorization)
      .expect('Content-Type', /json/)
      .expect(200)

    expect(messageRes.statusCode).to.equal(200)
    expect(messageRes.body).to.exist
    expect(messageRes.body.url).to.equal('https://github.com/worknenjoy/truppie/issues/76')
    expect(mailSpySuccess).to.have.been.called()
  })

  it('should redirect to profile with an error when private task auth returns an invalid code', async () => {
    nockAuthInvalidCode()
    const res = await agent
      .get('/callback/github/private/')
      .query({ code: 'eb518274e906c68580f7', state: privateTaskState(1) })
      .expect(302)

    expect(res.statusCode).to.equal(302)
    expect(res.headers.location).to.equal(
      `${process.env.FRONTEND_HOST}/#/profile?createTaskError=true&message=${encodeURIComponent(
        'The code passed is incorrect or expired.'
      )}`
    )
  })

  it('should receive code on the platform from github auth to the redirected url for private tasks with a valid code', async () => {
    nock('https://github.com')
      .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
      .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
      .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
    // A private repo is only readable with the user's OAuth token
    nock('https://api.github.com', {
      reqheaders: { authorization: 'token e72e16c7e42f292c6912e7710c838347ae178b4a' }
    })
      .get('/repos/alexanmtz/festifica/issues/1')
      .reply(200, getSingleIssue.issue)
      .get('/repos/alexanmtz/festifica/languages')
      .reply(200, { JavaScript: 100 })
      .get('/users/alexanmtz')
      .reply(200, { email: 'test@gmail.com' })

    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'teste@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(registerRes.statusCode).to.equal(200)
    expect(registerRes.body).to.exist
    const userId = registerRes.body.id

    const callbackRes = await agent
      .get('/callback/github/private/')
      .query({ code: 'eb518274e906c68580f7', state: privateTaskState(userId) })
      .expect(302)

    expect(callbackRes.statusCode).to.equal(302)
    const createdTask = await models.Task.findOne({ where: { userId } })
    expect(createdTask).to.exist
    expect(callbackRes.headers.location).to.equal(
      `${process.env.FRONTEND_HOST}/#/task/${createdTask.id}`
    )
    expect(createdTask.private).to.equal(true)
    expect(createdTask.not_listed).to.equal(true)
    expect(createdTask.token).to.not.exist
  })

  it('should import a private task even when the repo owner has no public email', async () => {
    nock('https://github.com')
      .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
      .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
      .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
    nock('https://api.github.com')
      .get('/repos/alexanmtz/festifica/issues/1')
      .reply(200, getSingleIssue.issue)
      .get('/repos/alexanmtz/festifica/languages')
      .reply(200, {})
      .get('/users/alexanmtz')
      .reply(200, { email: null })

    // Someone else already on Gitpay must not become a member of this task
    await agent.post('/auth/register').send({ email: 'first@gmail.com', password: 'teste' })
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'owner-no-email@gmail.com', password: 'teste' })
      .expect(200)
    const userId = registerRes.body.id

    const callbackRes = await agent
      .get('/callback/github/private/')
      .query({ code: 'eb518274e906c68580f7', state: privateTaskState(userId) })
      .expect(302)

    const createdTask = await models.Task.findOne({ where: { userId } })
    expect(createdTask).to.exist
    expect(callbackRes.headers.location).to.equal(
      `${process.env.FRONTEND_HOST}/#/task/${createdTask.id}`
    )
    const members = await models.Member.findAll({ where: { taskId: createdTask.id } })
    expect(members).to.have.length(0)
  })

  it('should not create a private task for a userId passed in the query without a valid state', async () => {
    const victim = await UserFactory({ email: 'victim@gitpay.me', password: 'teste' })
    const forgedState = jwt.sign(
      { userId: victim.id, url: privateTaskUrl },
      'not-the-secret-phrase'
    )

    for (const query of [
      { userId: victim.id, url: privateTaskUrl, code: 'eb518274e906c68580f7' },
      { code: 'eb518274e906c68580f7', state: forgedState }
    ]) {
      const res = await agent.get('/callback/github/private/').query(query).expect(302)
      expect(res.headers.location).to.equal(
        `${process.env.FRONTEND_HOST}/#/profile?createTaskError=true&message=${encodeURIComponent(
          'The import session expired. Please try again.'
        )}`
      )
    }
    expect(await models.Task.count({ where: { userId: victim.id } })).to.equal(0)
  })

  it('should require authentication to send invite, funding and report emails', async () => {
    const owner = await UserFactory({ email: 'mail_relay_owner@gitpay.me', password: 'teste' })
    const task = await TaskFactory({ userId: owner.id, title: 'Mail relay task' })

    await agent
      .post(`/tasks/${task.id}/invite/`)
      .send({ email: 'anyone@example.com', name: 'x', message: 'spam' })
      .expect(403)
    await agent
      .post(`/tasks/${task.id}/funding/`)
      .send({ email: 'anyone@example.com', comment: 'spam' })
      .expect(403)
    await agent
      .post(`/tasks/${task.id}/report`)
      .send({ reason: 'spam', baseUrl: 'https://evil.example.com' })
      .expect(403)
  })

  it('should not let a user remove the assignee of a task they do not own', async () => {
    const owner = await UserFactory({ email: 'unassign_owner@gitpay.me', password: 'teste' })
    const assignee = await UserFactory({ email: 'unassign_assignee@gitpay.me', password: 'teste' })
    const task = await TaskFactory({ userId: owner.id, status: 'in_progress' })
    const assign = await AssignFactory({ userId: assignee.id, TaskId: task.id })
    await task.update({ assigned: assign.id })

    const attacker = await registerAndLogin(agent, { email: 'unassign_attacker@gitpay.me' })
    const res = await agent
      .put(`/tasks/${task.id}/assignment/remove`)
      .set('Authorization', attacker.headers.authorization)
      .send({ message: 'bye' })

    expect(res.body.error).to.equal('task_not_found')
    await task.reload()
    expect(task.assigned).to.equal(assign.id)
    expect(task.status).to.equal('in_progress')
  })

  describe('task fetch', () => {
    beforeEach(async () => {
      nock('https://api.github.com')
        .persist()
        .get('/users/worknenjoy')
        .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
        .reply(200, getSingleRepo.repo)
    })

    it('should fetch task', async () => {
      const github_url = 'https://github.com/worknenjoy/gitpay/issues/1080'

      nock('https://github.com')
        .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
        .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
        .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
      nock('https://api.github.com')
        .persist()
        .get('/repos/worknenjoy/gitpay/issues/1080')
        .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
        .reply(200, getSingleIssue.issue)
      nock('https://api.github.com')
        .persist()
        .get('/repos/worknenjoy/gitpay')
        .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
        .reply(200, getSingleRepo.repo)

      const task = await models.Task.build({
        url: github_url,
        provider: 'github',
        title: 'foo'
      }).save()
      const res = await agent
        .get(`/tasks/fetch/${task.dataValues.id}`)
        .expect('Content-Type', /json/)
        .expect(200)

      expect(res.statusCode).to.equal(200)
      expect(res.body).to.exist
      expect(res.body.metadata.id).to.equal('1080')
      expect(res.body.url).to.equal(github_url)
      expect(res.body.title).to.equal('Improving testing code')
      expect(res.body.status).to.equal('open')
      expect(res.body.metadata).to.exist
      expect(res.body.metadata.user).to.equal('worknenjoy')
      expect(res.body.metadata.company).to.equal('worknenjoy')
      expect(res.body.metadata.projectName).to.equal('gitpay')
      expect(res.body.metadata.issue.url).to.equal(
        'https://api.github.com/repos/worknenjoy/gitpay/issues/1080'
      )
    })

    it('should not leak sensitive user fields for the task owner or nested order/assign users', async () => {
      const owner = await UserFactory({ name: 'Task Owner' })
      const orderPlacer = await UserFactory({ name: 'Order Placer' })
      const assignee = await UserFactory({ name: 'Assignee' })

      const task = await TaskFactory({
        userId: owner.id,
        private: true
      })
      await OrderFactory({ userId: orderPlacer.id, TaskId: task.id })
      await AssignFactory({ userId: assignee.id, TaskId: task.id })

      const res = await agent
        .get(`/tasks/fetch/${task.id}`)
        .expect('Content-Type', /json/)
        .expect(200)

      for (const field of USER_SENSITIVE_ATTRIBUTES) {
        expect(res.body.User).to.not.have.property(field)
        for (const order of res.body.Orders || []) {
          expect(order.User).to.not.have.property(field)
        }
        for (const assign of res.body.Assigns || []) {
          expect(assign.User).to.not.have.property(field)
        }
      }
    })

    it('should fetch task and not sync status in_progress on Gitpay and open on Github', async () => {
      const github_url = 'https://github.com/worknenjoy/gitpay/issues/1080'

      nock('https://github.com')
        .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
        .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
        .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
      nock('https://api.github.com')
        .persist()
        .get('/repos/worknenjoy/gitpay/issues/1080')
        .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
        .reply(200, getSingleIssue.issue)
      nock('https://api.github.com')
        .persist()
        .get('/repos/worknenjoy/gitpay')
        .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
        .reply(200, getSingleRepo.repo)

      const task = await models.Task.build({
        url: github_url,
        provider: 'github',
        title: 'foo'
      }).save()
      await models.Task.update({ status: 'in_progress' }, { where: { id: task.dataValues.id } })

      const res = await agent
        .get(`/tasks/fetch/${task.dataValues.id}`)
        .expect('Content-Type', /json/)
        .expect(200)

      expect(res.statusCode).to.equal(200)
      expect(res.body).to.exist
      expect(res.body.metadata.id).to.equal('1080')
      expect(res.body.status).to.equal('in_progress')
    })

    it('should fetch task and sync status in_progress on Gitpay and closed on Github', async () => {
      const github_url = 'https://github.com/worknenjoy/gitpay/issues/1080'

      const closedIssue = getSingleIssue.issue
      closedIssue.state = 'closed'

      nock('https://github.com')
        .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
        .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
        .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
      nock('https://api.github.com')
        .persist()
        .get('/repos/worknenjoy/gitpay/issues/1080')
        .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
        .reply(200, closedIssue)
      nock('https://api.github.com')
        .persist()
        .get('/repos/worknenjoy/gitpay')
        .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
        .reply(200, getSingleRepo.repo)

      const task = await models.Task.build({
        url: github_url,
        provider: 'github',
        title: 'foo'
      }).save()
      await models.Task.update({ status: 'in_progress' }, { where: { id: task.dataValues.id } })

      const res = await agent
        .get(`/tasks/fetch/${task.dataValues.id}`)
        .expect('Content-Type', /json/)
        .expect(200)

      expect(res.statusCode).to.equal(200)
      expect(res.body).to.exist
      expect(res.body.metadata.id).to.equal('1080')
      expect(res.body.status).to.equal('closed')
    })
  })

  xit('should update task value', async () => {
    const github_url = 'https://github.com/worknenjoy/truppie/issues/98'

    nock('https://github.com')
      .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
      .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
      .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
    nock('https://api.github.com')
      .get('/repos/worknenjoy/truppie/issues/98')
      .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
      .reply(200, sampleIssue.issue)

    const task = await models.Task.build({ url: github_url, value: 0 }).save()
    const res = await agent
      .put('/tasks/update')
      .send({ id: task.dataValues.id, value: 200 })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body).to.exist
    expect(res.body.value).to.equal('200')
  })

  xit('should update task status', async () => {
    const github_url = 'https://github.com/worknenjoy/truppie/issues/98'

    nock('https://github.com')
      .post('/login/oauth/access_token/', { code: 'eb518274e906c68580f7' })
      .basicAuth({ user: secrets.github.id, pass: secrets.github.secret })
      .reply(200, { access_token: 'e72e16c7e42f292c6912e7710c838347ae178b4a' })
    nock('https://api.github.com')
      .get('/repos/worknenjoy/truppie/issues/98')
      .query({ client_id: secrets.github.id, client_secret: secrets.github.secret })
      .reply(200, sampleIssue.issue)

    const task = await models.Task.build({ url: github_url }).save()
    const res = await agent
      .put('/tasks/update')
      .send({ id: task.dataValues.id, status: 'in_progress' })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body).to.exist
    expect(res.body.status).to.equal('in_progress')
  })

  xit('should update task with associated order no logged users', async () => {
    const github_url = 'https://github.com/worknenjoy/truppie/issues/98'
    const order = {
      source_id: 'tok_visa',
      currency: 'BRL',
      amount: 200,
      email: 'foo@mail.com'
    }

    const task = await models.Task.build({ url: github_url, provider: 'github' }).save()
    const res = await agent
      .put('/tasks/update')
      .send({ id: task.dataValues.id, value: 200, Orders: [order] })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body).to.exist
    expect(res.body.value).to.equal('200')
  })

  xit('should update task with associated order declined', async () => {
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'teste_order_declined@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = registerRes.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'
    const order = {
      source_id: 'tok_chargeDeclined',
      currency: 'BRL',
      amount: 200,
      email: 'foo@mail.com',
      userId: userId
    }

    const task = await models.Task.build({ url: github_url, provider: 'github' }).save()
    const res = await agent
      .put('/tasks/update')
      .send({ id: task.dataValues.id, value: 200, Orders: [order] })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body.code).to.equal('card_declined')
  })

  xit('should update task with associated user assigned', async () => {
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'teste_task_user_assigned@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = registerRes.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'

    const task = await models.Task.build({
      url: github_url,
      provider: 'github',
      userId: userId
    }).save()
    const res = await agent
      .put('/tasks/update')
      .send({
        id: task.dataValues.id,
        value: 200,
        Offers: [{ userId: userId, value: 100 }],
        Assigns: [{ userId: userId }]
      })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body.value).to.equal('200')
  })

  xit('should update task with associated user offer', async () => {
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'teste_user_assigned_and_offer@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = registerRes.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'

    const task = await models.Task.build({
      url: github_url,
      provider: 'github',
      userId: userId
    }).save()
    const res = await agent
      .put('/tasks/update')
      .send({
        id: task.dataValues.id,
        value: 200,
        Assigns: [{ userId: userId }],
        Offers: [{ userId: userId, value: 100 }]
      })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body.value).to.equal('200')
  })

  xit('should accept offer', async () => {
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'teste_user_accept_work@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = registerRes.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/77777'

    const task = await models.Task.build({ url: github_url, userId: userId }).save()
    const updateRes = await agent
      .put('/tasks/update')
      .send({
        id: task.dataValues.id,
        value: 200,
        Assigns: [{ userId: userId }],
        Offers: [{ userId: userId, value: 100 }]
      })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(updateRes.body.value).to.equal('200')

    const acceptRes = await agent
      .get(`/tasks/${task.dataValues.id}/accept/${1}`)
      .expect('Content-Type', /json/)
      .expect(200)

    expect(acceptRes.body.value).to.equal('200')
  })

  xit('should update task with members and roles', async () => {
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'test23232fafa32@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = registerRes.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'

    const task = await models.Task.build({
      url: github_url,
      provider: 'github',
      userId: userId
    }).save()
    const role = await models.Role.build({ name: 'admin', label: 'admin' }).save()

    const res = await agent
      .put('/tasks/update')
      .send({
        id: task.dataValues.id,
        value: 200,
        Members: [{ userId: userId, roleId: role.dataValues.id }]
      })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body.value).to.equal('200')
  })

  xit('should update task with an existent user assigned', async () => {
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'testetaskuserassigned@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = registerRes.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'

    const task = await models.Task.build({
      url: github_url,
      provider: 'github',
      userId: userId
    }).save()
    const assign = await task.createAssign({ userId: userId })

    const res = await agent
      .put('/tasks/update')
      .send({ id: task.dataValues.id, value: 200, assigned: assign.dataValues.id })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body.value).to.equal('200')
    expect(res.body.assigned).to.exist
  })

  xit('should update status to in_progress when an user is assigned', async () => {
    const registerRes = await agent
      .post('/auth/register')
      .send({ email: 'testetaskuserassigned@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = registerRes.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'

    const task = await models.Task.build({
      url: github_url,
      provider: 'github',
      userId: userId
    }).save()
    const assign = await task.createAssign({ userId: userId })

    const res = await agent
      .put('/tasks/update')
      .send({ id: task.dataValues.id, value: 200, assigned: assign.dataValues.id })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body.value).to.equal('200')
    expect(res.body.assigned).to.exist
    expect(res.body.status).to.equal('in_progress')
  })

  it('should update status to closed when is paid', async () => {
    const task = await models.Task.build({
      url: 'http://github.com/check/issue/1',
      transfer_id: 'foo'
    }).save()
    const order = await task.createOrder({
      source_id: '12345',
      currency: 'BRL',
      amount: 256.56,
      status: 'succeeded',
      paid: true
    })

    await agent
      .get(`/tasks/${task.dataValues.id}/sync/value`)
      .expect('Content-Type', /json/)
      .expect(200)

    const t = await models.Task.findOne({ where: { id: task.dataValues.id } })
    expect(t.dataValues.status).to.equal('closed')
    expect(t.dataValues.value).to.equal('256.56')
  })

  xit('should update status to open when an user is unassigned', async () => {
    const user = await agent
      .post('/auth/register')
      .send({ email: 'testetaskuserassigned@gmail.com', password: 'teste' })
      .expect('Content-Type', /json/)
      .expect(200)

    const userId = user.body.id
    const github_url = 'https://github.com/worknenjoy/truppie/issues/76'

    const task = await models.Task.build({
      url: github_url,
      provider: 'github',
      userId: userId
    }).save()
    const assign = await task.createAssign({ userId: userId })

    const res = await agent
      .put('/tasks/update')
      .send({ id: task.dataValues.id, value: 200, assigned: assign.dataValues.id })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(res.body.value).to.equal('200')
    expect(res.body.assigned).to.exist
    expect(res.body.status).to.equal('in_progress')

    const logged = await login(agent, {
      email: 'testetaskuserassigned@gmail.com',
      password: 'teste'
    })
    const unassign = await agent
      .put(`/tasks/${task.dataValues.id}/assignment/remove`)
      .set('Authorization', logged.headers.authorization)
      .send({ id: task.dataValues.id, userId })
      .expect('Content-Type', /json/)
      .expect(200)

    expect(unassign.body.value).to.equal('200')
    expect(unassign.body.assigned).to.not.exist
    expect(unassign.body.status).to.equal('open')
  })

  xit('should send message to the author', async () => {
    chai.use(spies)
    const mailSpySuccess = chai.spy.on(TaskMail, 'messageAuthor')
    const firstUser = await register(agent, { email: 'owntask@gitpay.me', password: '1234' })
    const task = await buildTask({ userId: firstUser.body.id })
    const res = await registerAndLogin(agent)
    await agent
      .post(`/tasks/${task.id}/message/author`)
      .send({
        message: 'foo message'
      })
      .set('Authorization', res.headers.authorization)
      .expect(200)
    expect(mailSpySuccess).to.have.been.called()
  })
})
