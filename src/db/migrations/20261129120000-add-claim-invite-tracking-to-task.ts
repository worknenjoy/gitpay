import { QueryInterface, DataTypes } from 'sequelize'

export async function up({ queryInterface }: { queryInterface: QueryInterface }) {
  await queryInterface.addColumn('Tasks', 'claim_first_notified_at', {
    type: DataTypes.DATE,
    allowNull: true
  })
  await queryInterface.addColumn('Tasks', 'invite_retries', {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0
  })
  await queryInterface.addColumn('Tasks', 'invite_first_notified_at', {
    type: DataTypes.DATE,
    allowNull: true
  })
}

export async function down({ queryInterface }: { queryInterface: QueryInterface }) {
  await queryInterface.removeColumn('Tasks', 'invite_first_notified_at')
  await queryInterface.removeColumn('Tasks', 'invite_retries')
  await queryInterface.removeColumn('Tasks', 'claim_first_notified_at')
}
