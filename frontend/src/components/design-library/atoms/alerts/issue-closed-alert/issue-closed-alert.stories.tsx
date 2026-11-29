import type { Meta, StoryObj } from '@storybook/react'
import IssueClosedAlert from './issue-closed-alert'

const meta: Meta<typeof IssueClosedAlert> = {
  title: 'Design Library/Atoms/Alerts/IssueClosedAlert',
  component: IssueClosedAlert,
  parameters: { layout: 'padded' }
}

export default meta
type Story = StoryObj<typeof IssueClosedAlert>

export const RefundedBounty: Story = {
  args: { reason: 'refunded', context: 'bounty', amount: 350 }
}
export const RefundedBountyNoAmount: Story = { args: { reason: 'refunded', context: 'bounty' } }
export const RefundedSolution: Story = { args: { reason: 'refunded', context: 'solution' } }
export const ClosedBounty: Story = { args: { reason: 'manual', context: 'bounty' } }
export const ClosedSolution: Story = { args: { reason: 'other', context: 'solution' } }
