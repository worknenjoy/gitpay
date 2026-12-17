import type { Meta, StoryObj } from '@storybook/react'
import IssueProviderStatusAlert from './issue-provider-status-alert'

const meta: Meta<typeof IssueProviderStatusAlert> = {
  title: 'Design Library/Atoms/Alerts/IssueProviderStatusAlert',
  component: IssueProviderStatusAlert,
  parameters: { layout: 'padded' }
}

export default meta
type Story = StoryObj<typeof IssueProviderStatusAlert>

export const Private: Story = { args: { status: 'private' } }
export const Deleted: Story = { args: { status: 'deleted' } }
export const Unavailable: Story = { args: { status: 'unavailable' } }
export const NotFound: Story = { args: { status: 'not_found' } }
export const IssuesDisabled: Story = { args: { status: 'issues_disabled' } }
export const Available: Story = {
  args: {
    status: 'available',
    lastSyncedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
  }
}
/** No sync time known: generic in-sync message. */
export const AvailableWithoutSyncDate: Story = { args: { status: 'available' } }
