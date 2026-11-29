import { Op } from 'sequelize'
import { type IssueStatus } from '../../../types/issue'
import Models from '../../../models'
import { IssueStatuses } from '../../../constants/issue'
import { TaskStates } from '../../../constants/task'
const models = Models as any

export const findUnclaimedBounties = async () => {
  const tasks = await models.Task.findAll({
    where: {
      [Op.and]: [
        { value: { [Op.gt]: 0 } },
        { status: IssueStatuses.CLOSED as IssueStatus },
        { paid: false },
        { transfer_id: null },
        { TransferId: null },
        { '$Transfer.id$': null },
        // Only funded tasks still hold sponsor money that can be claimed or refunded
        { state: TaskStates.FUNDED }
      ]
    },
    include: [models.Order, models.Transfer, models.User]
  })
  return tasks
}
