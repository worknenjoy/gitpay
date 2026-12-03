import secrets from '../../config/secrets'
import requestPromise from 'request-promise'

type GithubConnectProps = {
  uri: string
  /** User OAuth token, needed to read issues in private repositories. */
  token?: string
}

export const GithubConnect = async ({ uri, token }: GithubConnectProps) => {
  const githubClientId = secrets.github.id
  const githubClientSecret = secrets.github.secret

  const response = await requestPromise({
    uri,
    headers: {
      'User-Agent': 'octonode/0.3 (https://github.com/pksunkara/octonode) terminal/0.0',
      ...(token ? { Authorization: `token ${token}` } : {})
    },
    qs: token
      ? undefined
      : {
          client_id: githubClientId,
          client_secret: githubClientSecret
        },
    json: true
  })

  return response
}
