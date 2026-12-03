import React from 'react'
import { useIntl } from 'react-intl'
import {
  VisibilityOutlined as PublicIcon,
  VisibilityOffOutlined as UnlistedIcon,
  LockOutlined as PrivateIcon,
  ExpandMore as ChevronIcon
} from '@mui/icons-material'
import ActionsMenu from 'design-library/molecules/menus/actions-menu/actions-menu'
import { Trigger, ReadOnly } from './issue-visibility-menu.styles'

export type IssueVisibility = 'public' | 'unlisted' | 'private'

type IssueVisibilityMenuProps = {
  value: IssueVisibility
  /** Without it (non-owners) the visibility shows read-only. */
  onChange?: (value: IssueVisibility) => void
  defaultOpen?: boolean
}

const IssueVisibilityMenu = ({ value, onChange, defaultOpen }: IssueVisibilityMenuProps) => {
  const intl = useIntl()
  const options: { id: IssueVisibility; label: string; description: string }[] = [
    {
      id: 'public',
      label: intl.formatMessage({ id: 'issue.visibility.public', defaultMessage: 'Public' }),
      description: intl.formatMessage({
        id: 'issue.visibility.public.description',
        defaultMessage: 'Listed in Explore and search. Anyone can find it.'
      })
    },
    {
      id: 'unlisted',
      label: intl.formatMessage({ id: 'issue.visibility.unlisted', defaultMessage: 'Not listed' }),
      description: intl.formatMessage({
        id: 'issue.visibility.unlisted.description',
        defaultMessage: 'Hidden from Explore and search. Anyone with the link can open it.'
      })
    }
  ]
  // Set when the issue was imported as private. It also changes how the issue syncs with
  // GitHub, so it is shown here but not switchable from this menu.
  const privateOption = {
    id: 'private' as IssueVisibility,
    label: intl.formatMessage({ id: 'issue.visibility.private', defaultMessage: 'Private' }),
    description: intl.formatMessage({
      id: 'issue.visibility.private.description',
      defaultMessage: 'Imported as private. Hidden from Explore and search.'
    })
  }
  const icon = (id: IssueVisibility) =>
    id === 'private' ? (
      <PrivateIcon fontSize="small" />
    ) : id === 'public' ? (
      <PublicIcon fontSize="small" />
    ) : (
      <UnlistedIcon fontSize="small" />
    )
  const current =
    value === 'private'
      ? privateOption
      : options.find((option) => option.id === value) || options[0]

  if (!onChange || value === 'private') {
    return (
      <ReadOnly title={value === 'private' ? privateOption.description : undefined}>
        {icon(current.id)}
        {current.label}
      </ReadOnly>
    )
  }

  return (
    <ActionsMenu
      align="left"
      menuWidth={300}
      defaultOpen={defaultOpen}
      renderTrigger={(props) => (
        <Trigger
          type="button"
          onClick={props.onClick}
          aria-haspopup={props['aria-haspopup']}
          aria-expanded={props['aria-expanded']}
          title={intl.formatMessage({
            id: 'issue.visibility.change',
            defaultMessage: 'Change visibility'
          })}
        >
          {icon(current.id)}
          {current.label}
          <ChevronIcon fontSize="small" />
        </Trigger>
      )}
      actions={options.map((option) => ({
        children: option.label,
        description: option.description,
        icon: icon(option.id),
        selected: option.id === value,
        onClick: () => option.id !== value && onChange(option.id)
      }))}
    />
  )
}

export default IssueVisibilityMenu
