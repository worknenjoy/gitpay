import request from 'supertest'
import { expect } from 'chai'
import sinon from 'sinon'
import jwt from 'jsonwebtoken'
import api from '../../../src/server'
import Models from '../../../src/models'
import SendMail from '../../../src/mail/mail'
import { registerAndLogin, truncateModels } from '../../helpers'
import { TaskFactory } from '../../factories'

const agent = request.agent(api)
const models = Models as any

describe('POST /tasks/:id/claim', () => {
  let mailStub: sinon.SinonStub

  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.User)
    mailStub = sinon.stub(SendMail, 'success').resolves(true)
  })

  afterEach(() => {
    mailStub.restore()
  })

  it('rejects unauthenticated requests and sends no email', async () => {
    const victim = await registerAndLogin(agent, { email: 'claim-victim@gitpay.me' })
    const task = await TaskFactory({ title: 'Old task', userId: victim.body.id })

    await agent
      .post(`/tasks/${task.id}/claim`)
      .send({ taskId: task.id, userId: victim.body.id, comments: 'x' })
      .expect(403)

    expect(mailStub.called).to.equal(false)
  })

  it('does not accept non-login tokens signed with the same secret as a login', async () => {
    await registerAndLogin(agent, { email: 'claim-first-user@gitpay.me' })
    const secret = process.env.SECRET_PHRASE as string
    const tokens = [
      jwt.sign(123 as any, secret), // claim / report token shape
      jwt.sign({ taskId: 1, userId: 1, action: 'donate' }, secret), // donate token
      jwt.sign({ userId: 1, url: 'https://github.com/a/b/issues/1' }, secret) // OAuth state
    ]

    for (const token of tokens) {
      await agent.get('/user').set('Authorization', `Bearer ${token}`).expect(403)
    }
  })

  it('sends the claim email to the logged-in user, ignoring userId in the body', async () => {
    const victim = await registerAndLogin(agent, { email: 'claim-victim2@gitpay.me' })
    const caller = await registerAndLogin(agent, { email: 'claim-caller@gitpay.me' })
    const task = await TaskFactory({ title: 'Old task', userId: victim.body.id })

    await agent
      .post(`/tasks/${task.id}/claim`)
      .set('Authorization', caller.headers.authorization)
      .send({ taskId: task.id, userId: victim.body.id, comments: 'x' })
      .expect(200)

    expect(mailStub.calledOnce).to.equal(true)
    expect(mailStub.firstCall.args[0].email).to.equal('claim-caller@gitpay.me')
  })
})
