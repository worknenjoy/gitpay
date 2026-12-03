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

  const handleImportIssue = async ({ url, provider, privateRepo, notListed }) => {
    if (privateRepo && (await needsGithubAccessToImport(url, provider))) {
      window.location.href = `${api.API_URL}/authorize/github/private/?url=${encodeURIComponent(
        url
      )}&token=${Auth.getToken()}`
      return
    }
    // The API reads private / not_listed (it used to get privateRepo / notListed and ignore them).
    await createTask(
      { url, provider, private: !!privateRepo, not_listed: !!notListed || !!privateRepo },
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
