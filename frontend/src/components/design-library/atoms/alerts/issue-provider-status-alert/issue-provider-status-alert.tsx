import React from 'react'
import { AlertTitle } from '@mui/material'
import {
  LockOutlined as LockIcon,
  DeleteOutline as DeletedIcon,
  VisibilityOff as UnavailableIcon,
  CheckCircleOutline as SyncedIcon
} from '@mui/icons-material'
import { FormattedMessage } from 'react-intl'
import MomentComponent from 'moment'
import CustomAlert from 'design-library/atoms/alerts/alert/alert'

/** Availability of the issue on the provider side (Task.provider_status), not Gitpay visibility. */
export type IssueProviderStatus =
  | 'available'
  | 'private'
  | 'deleted'
  | 'issues_disabled'
  | 'not_found'
  | 'unavailable'

type IssueProviderStatusAlertProps = {
  status?: IssueProviderStatus | string | null
  /** When the issue was last synced with GitHub. Shown in the `available` state when given. */
  lastSyncedAt?: Date | string | null
}

const SyncedAlert = ({ lastSyncedAt }: { lastSyncedAt?: Date | string | null }) => {
  const date = lastSyncedAt ? new Date(lastSyncedAt) : null
  const valid = date && !Number.isNaN(date.getTime())
  return (
    <CustomAlert completed severity="success" icon={<SyncedIcon fontSize="small" />} elevation={0}>
      <AlertTitle sx={{ fontSize: 13.5, fontWeight: 500, mb: 0 }}>
        <FormattedMessage
          id="issue.provider.available.title"
          defaultMessage="Up to date with GitHub"
        />
      </AlertTitle>
      <span style={{ fontSize: 12.5, lineHeight: 1.45 }}>
        {valid ? (
          <FormattedMessage
            id="issue.provider.available.lastSync"
            defaultMessage="Last synced {ago}."
            values={{ ago: MomentComponent(date).fromNow() }}
          />
        ) : (
          <FormattedMessage
            id="issue.provider.available.description"
            defaultMessage="This issue is in sync with the original issue on GitHub."
          />
        )}
      </span>
    </CustomAlert>
  )
}

const CONTENT: Record<
  Exclude<IssueProviderStatus, 'available'>,
  { icon: React.ReactNode; title: React.ReactNode; description: React.ReactNode }
> = {
  private: {
    icon: <LockIcon fontSize="small" />,
    title: (
      <FormattedMessage id="issue.provider.private.title" defaultMessage="Private on GitHub" />
    ),
    description: (
      <FormattedMessage
        id="issue.provider.private.description"
        defaultMessage="The repository for this issue is private on GitHub. Only people with access to it can see the original issue."
      />
    )
  },
  deleted: {
    icon: <DeletedIcon fontSize="small" />,
    title: (
      <FormattedMessage id="issue.provider.deleted.title" defaultMessage="Deleted on GitHub" />
    ),
    description: (
      <FormattedMessage
        id="issue.provider.deleted.description"
        defaultMessage="The original issue was deleted on GitHub. The details shown here are the last ones Gitpay saved."
      />
    )
  },
  issues_disabled: {
    icon: <UnavailableIcon fontSize="small" />,
    title: (
      <FormattedMessage
        id="issue.provider.issuesDisabled.title"
        defaultMessage="Issues disabled on GitHub"
      />
    ),
    description: (
      <FormattedMessage
        id="issue.provider.issuesDisabled.description"
        defaultMessage="Issues were turned off for this repository on GitHub, so the original issue can't be opened."
      />
    )
  },
  not_found: {
    icon: <UnavailableIcon fontSize="small" />,
    title: (
      <FormattedMessage
        id="issue.provider.notFound.title"
        defaultMessage="Issue not found on GitHub"
      />
    ),
    description: (
      <FormattedMessage
        id="issue.provider.notFound.description"
        defaultMessage="The repository exists but this issue can't be found on GitHub anymore."
      />
    )
  },
  unavailable: {
    icon: <UnavailableIcon fontSize="small" />,
    title: (
      <FormattedMessage
        id="issue.provider.unavailable.title"
        defaultMessage="No longer accessible on GitHub"
      />
    ),
    description: (
      <FormattedMessage
        id="issue.provider.unavailable.description"
        defaultMessage="The repository was made private or removed on GitHub. The details shown here are the last ones Gitpay saved."
      />
    )
  }
}

/** The issue's state on GitHub: in sync (with last sync time) or why it can't be reached. Renders nothing when unknown. */
const IssueProviderStatusAlert = ({ status, lastSyncedAt }: IssueProviderStatusAlertProps) => {
  if (status === 'available') return <SyncedAlert lastSyncedAt={lastSyncedAt} />
  const content = status ? CONTENT[status as keyof typeof CONTENT] : null
  if (!content) return null
  return (
    <CustomAlert completed severity="warning" icon={content.icon} elevation={0}>
      <AlertTitle sx={{ fontSize: 13.5, fontWeight: 500, mb: 0 }}>{content.title}</AlertTitle>
      <span style={{ fontSize: 12.5, lineHeight: 1.45 }}>{content.description}</span>
    </CustomAlert>
  )
}

export default IssueProviderStatusAlert
