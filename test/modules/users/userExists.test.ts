import { expect } from 'chai'
import Models from '../../../src/models'
import { truncateModels } from '../../helpers'
import { UserFactory } from '../../factories'
import { userExists } from '../../../src/modules/users'

const models = Models as any

describe('Modules - Users - userExists', () => {
  beforeEach(async () => {
    await truncateModels(models.User)
  })

  it('finds a user by email', async () => {
    const user = await UserFactory({ email: 'owner@gitpay.me' })
    const found: any = await userExists({ email: 'owner@gitpay.me' })
    expect(found.dataValues.id).to.equal(user.id)
  })

  it('does not match any user without an id or email', async () => {
    await UserFactory({ email: 'someone@gitpay.me' })
    // A GitHub profile without a public email gave { email: null }, which matched
    // an arbitrary user who was then added as company owner of the issue.
    expect(await userExists({ email: null as any })).to.equal(false)
    expect(await userExists({ email: '' })).to.equal(false)
    expect(await userExists({})).to.equal(false)
  })
})
