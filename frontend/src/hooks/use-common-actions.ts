import { useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import api from '../consts'
import Auth from '../modules/auth'
import { needsGithubAccessToImport } from '../utils/issue-url'

const useCommonActions = ({
  isLogged,
  user,
  registerUser,
  forgotPassword,
  createTask,
  info,
  getInfo,
  signOut,
  roles,
  fetchRoles
}) => {
  const history = useHistory()

  const handleSignupUser = async (data) => {
    await registerUser(data)
  }

  const handleForgotPassword = async (data) => {
    await forgotPassword(data)
  }

  // Two dialogs call this: the topbar one sends private / not_listed (and has already
  // sent private GitHub repos to the GitHub sign-in), the dashboard one sends privateRepo / notListed.
  const handleImportIssue = async (data) => {
    const { url, provider } = data
    const isPrivate = !!(data.private ?? data.privateRepo)
    const notListed = !!(data.not_listed ?? data.notListed)
    if (data.privateRepo && (await needsGithubAccessToImport(url, provider))) {
      window.location.href = `${api.API_URL}/authorize/github/private/?url=${encodeURIComponent(
        url
      )}&token=${Auth.getToken()}`
      return
    }
    await createTask(
      { url, provider, private: isPrivate, not_listed: notListed || isPrivate },
      history
    )
  }

  useEffect(() => {
    isLogged?.()
  }, [])

  return {
    user: user,
    bottomBarProps: {
      info,
      getInfo
    },
    accountMenuProps: {
      signOut
    },
    loginFormSignupFormProps: {
      onSubmit: handleSignupUser,
      roles,
      fetchRoles
    },
    loginFormForgotFormProps: {
      onSubmit: handleForgotPassword
    },
    importIssuesProps: {
      onImport: handleImportIssue
    }
  }
}

export default useCommonActions
