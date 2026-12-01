import React from 'react'
import { FormattedMessage } from 'react-intl'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, Stack, Typography } from '@mui/material'
import HeroTitle from 'design-library/atoms/typography/hero-title/hero-title'

export type FourOFourReason = 'page' | 'issue'

type FourOFourPublicPageProps = {
  /** What was not found. `issue` explains that the issue may have been removed. */
  reason?: FourOFourReason
}

const FourOFourPublicPage = ({ reason = 'page' }: FourOFourPublicPageProps) => {
  const isIssue = reason === 'issue'

  return (
    <Box
      component="section"
      sx={{
        maxWidth: 640,
        mx: 'auto',
        px: 3,
        py: { xs: 6, md: 10 },
        textAlign: 'center'
      }}
    >
      <Typography variant="overline" color="textSecondary" component="p">
        404
      </Typography>
      <HeroTitle level="h4">
        {isIssue ? (
          <FormattedMessage
            id="page.404.issue.title"
            defaultMessage="We couldn't find this issue"
          />
        ) : (
          <FormattedMessage id="page.404.title" defaultMessage="We couldn't find that page" />
        )}
      </HeroTitle>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        {isIssue ? (
          <FormattedMessage
            id="page.404.issue.description"
            defaultMessage="It may have been removed, or the link may be wrong. Browse the open issues to find one to work on or fund."
          />
        ) : (
          <FormattedMessage
            id="page.404.description"
            defaultMessage="The page may have moved, or the link may be wrong."
          />
        )}
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
        <Button variant="contained" color="primary" component={RouterLink} to="/explore">
          <FormattedMessage id="page.404.link.explore" defaultMessage="Explore issues" />
        </Button>
        <Button variant="outlined" color="primary" component={RouterLink} to="/">
          <FormattedMessage id="page.404.link.homepage" defaultMessage="Go to home" />
        </Button>
      </Stack>
    </Box>
  )
}

export default FourOFourPublicPage
