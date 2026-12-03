import React from 'react'
import { LinkButton, LabelButton, LinkButtonsListStyled } from './TopbarStyles'
import useMainNavItems, { MainNavItem } from '../../../../../../hooks/use-main-nav-items'
import { useHistory } from 'react-router'

type TopbarMenuProps = {
  onClick?: () => void
}

export const TopbarMenu = ({ onClick }: TopbarMenuProps) => {
  const menuItems = useMainNavItems()
  const history = useHistory()

  const handleClick = (item: MainNavItem) => {
    onClick?.()
    if (item.external && item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
      return
    }
    if (item.path) history.push(item.path)
  }

  return (
    <LinkButtonsListStyled>
      {menuItems.map((item, index) => (
        <LinkButton
          key={index}
          onClick={() => handleClick(item)}
          variant="text"
          size="small"
          color="primary"
        >
          <LabelButton>{item.label}</LabelButton>
        </LinkButton>
      ))}
    </LinkButtonsListStyled>
  )
}

export default TopbarMenu
