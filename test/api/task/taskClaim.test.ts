import request from 'supertest'
import { expect } from 'chai'
import sinon from 'sinon'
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
