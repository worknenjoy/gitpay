import React, { useState } from 'react'
import { FormattedMessage } from 'react-intl'
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  TextField,
  FormHelperText,
  FormControl,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import logoGithub from 'images/github-logo.png'
import logoBitbucket from 'images/bitbucket-logo.png'
import api from '../../../../../../consts'
import Auth from '../../../../../../modules/auth'
import {
  getIssueUrlProblem,
  IssueUrlProblem,
  needsGithubAccessToImport
} from '../../../../../../utils/issue-url'
import {
  FullWidthFormControl,
  ProvidersWrapper,
  ProviderButton
} from './import-issue-dialog.styles'

const ImportIssueDialog = ({ user, open, onClose, onCreate }) => {
  const { completed } = user
  const [error, setError] = useState<IssueUrlProblem>(null)
  const [url, setUrl] = useState('')
  const [provider, setProvider] = useState('github')
  const [privateRepo, setPrivateRepo] = useState(false)
  const [notListed, setNotListed] = useState(false)

  const onChange = (e: any) => {
    setUrl(e.target.value)
    setError(null)
  }

  const handleCreateTask = async (e: any) => {
    e?.preventDefault?.()
    // Catch repository links (and other non-issue URLs) here, before any request,
    // so the user stays in this dialog with an explanation instead of landing on an empty issue page.
    const problem = getIssueUrlProblem(url, provider)
    if (problem) {
      setError(problem)
      return
    }
    // Only a private GitHub repo needs the GitHub sign-in (repo access). A public issue marked
    // private is imported normally and just hidden on Gitpay.
    if (privateRepo && (await needsGithubAccessToImport(url, provider))) {
      window.location.href = `${api.API_URL}/authorize/github/private/?url=${encodeURIComponent(
        url
      )}&token=${Auth.getToken()}`
      return
    }
    try {
      await onCreate({
        private: !!privateRepo,
        not_listed: !!notListed || !!privateRepo,
        url: url,
        provider: provider
      })
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <form onSubmit={handleCreateTask} action="POST">
      <Dialog open={open} onClose={onClose} aria-label="form-dialog-title">
        <DialogTitle id="form-dialog-title">
          <FormattedMessage id="task.actions.insert.new" defaultMessage="Insert a new task" />
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            <Typography variant="subtitle1" gutterBottom>
              <FormattedMessage
                id="task.actions.insert.subheading"
                defaultMessage="Paste the url of an incident of Github or Bitbucket"
              />
            </Typography>
          </DialogContentText>
          <FullWidthFormControl error={!!error}>
            <TextField
              error={!!error}
              onChange={onChange}
              autoFocus
              margin="dense"
              id="url"
              name="url"
              label="URL"
              type="url"
              fullWidth
            />
            {provider === 'github' && (
              <FormControl component="fieldset">
                <FormGroup aria-label="position" row>
                  <FormControlLabel
                    value="private"
                    control={<Checkbox color="primary" />}
                    label="private"
                    labelPlacement="end"
                    onChange={(e) => setPrivateRepo(!privateRepo)}
                  />
                  <FormControlLabel
                    value="not_listed"
                    control={<Checkbox color="primary" />}
                    label="not listed"
                    labelPlacement="end"
                    onChange={(e) => setNotListed(!notListed)}
                  />
                </FormGroup>
              </FormControl>
            )}
            <ProvidersWrapper>
              <ProviderButton
                color="primary"
                variant={provider === 'github' ? 'contained' : 'outlined'}
                id="github"
                onClick={(e) => setProvider('github')}
              >
                <img width="16" src={logoGithub} />
                <span className="provider-label">Github</span>
              </ProviderButton>

              <ProviderButton
                color="primary"
                variant={provider === 'bitbucket' ? 'contained' : 'outlined'}
                id="bitbucket"
                onClick={(e) => setProvider('bitbucket')}
              >
                <img width="16" src={logoBitbucket} />
                <span className="provider-label">Bitbucket</span>
              </ProviderButton>
            </ProvidersWrapper>

            {error && (
              <FormHelperText error>
                {error === 'not_an_issue' ? (
                  <FormattedMessage
                    id="task.actions.insert.notAnIssue"
                    defaultMessage="This link isn't an issue. Open the issue you want to fund and paste its link, for example https://github.com/owner/repo/issues/123."
                  />
                ) : (
                  <FormattedMessage
                    id="task.actions.insert.novalid"
                    defaultMessage="This is not a valid URL"
                  />
                )}
              </FormHelperText>
            )}
          </FullWidthFormControl>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} color="primary">
            <FormattedMessage id="task.actions.cancel" defaultMessage="Cancel" />
          </Button>
          <Button disabled={!url} onClick={handleCreateTask} variant="contained" color="secondary">
            <FormattedMessage id="task.actions.insert.label" defaultMessage="Insert" />
          </Button>
        </DialogActions>
      </Dialog>
    </form>
  )
}

export default ImportIssueDialog
