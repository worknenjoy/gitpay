import { expect } from 'chai'
import { truncateModels, createTask, registerAndLogin } from '../../../helpers'
import { findUnclaimedBounties } from '../../../../src/queries/issue/bounty/findUnclaimedBounties'
import Models from '../../../../src/models'
import { UserFactory, IssueFactory, TransferFactory } from '../../../factories'

const models = Models as any

describe('Queries - Issue - Bounty - findUnclaimedBounties', () => {
  beforeEach(async () => {
    await truncateModels(models.Task)
    await truncateModels(models.Order)
    await truncateModels(models.User)
  })
  it('should return unclaimed bounties', async () => {
    const user = await UserFactory()
    const taskWithBountyUnclaimed = await IssueFactory({
      status: 'closed',
      state: 'funded',
      value: 100,
      paid: false,
      userId: user.id
    })
    // No succeeded order behind it (state created): nothing to claim or refund
    await IssueFactory({
      status: 'closed',
      state: 'created',
      value: 100,
      paid: false,
      userId: user.id
    })
    const taskWithBountyClaimed = await IssueFactory({
      status: 'closed',
      value: 100,
      paid: true,
      userId: user.id,
      transfer_id: 'some-transfer-id'
    })
    const taskWithoutBounty = await IssueFactory({
      status: 'closed',
      value: 0,
      paid: false,
      userId: user.id
    })

    const taskNoPaidButWithTransfer = await IssueFactory({
      status: 'closed',
      state: 'funded',
      value: 150,
      paid: false,
      userId: user.id
    })
    await TransferFactory({
      taskId: taskNoPaidButWithTransfer.id,
      userId: user.id,
      amount: 150,
      to: user.id
    })
    const unclaimedBounties = await findUnclaimedBounties()
    expect(unclaimedBounties).to.have.lengthOf(1)
    expect(unclaimedBounties[0].id).to.equal(taskWithBountyUnclaimed.id)
    expect(unclaimedBounties[0].User.id).to.equal(user.id)
  })
})
