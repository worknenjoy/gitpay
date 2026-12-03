import requestPromise from 'request-promise'
import models from '../../models'
import { GithubConnect } from '../../client/provider/github'
import TaskMail from '../../mail/task'
import { roleExists } from '../roles'
import { userExists } from '../users'
import project from '../../utils/project/projectHelpers'
import { issueAddedComment } from '../../bot/issueAddedComment'
import { notifyNewIssue } from '../../shared/slack'
import {
  GithubAccessRequiredError,
  parseAndValidateIssueUrl
} from '../../utils/issue/parse-and-validate-issue-url'

const currentModels = models as any

async function addRepoOwnerAsMember(task: any, userOrCompany: string, token?: string) {
  const role = await roleExists({ name: 'company_owner' })
  if (!role || !role.dataValues || !role.dataValues.id) return
  const userInfo = (await GithubConnect({
    uri: `https://api.github.com/users/${userOrCompany}`,
    token
  })) as any
  // Most GitHub profiles have no public email. userExists({}) would match any user.
  if (!userInfo || !userInfo.email) return
  const userExist = await userExists({ email: userInfo.email })
  if (userExist && userExist.dataValues && userExist.dataValues.id) {
    await task.createMember({
      userId: userExist.dataValues.id,
      roleId: role.dataValues.id
    })
  }
}

export async function taskBuilds(params: any) {
  // The OAuth token (private-repo import) is only used to read from GitHub, never saved.
  const { token, ...taskParameters } = params || {}
  const repoUrl = taskParameters.url
  const provider = taskParameters.provider
  const { userOrCompany, projectName, issueId } = parseAndValidateIssueUrl(repoUrl, provider)
  const userId = taskParameters.userId

  if (!userId) return false

  let uri: string

  switch (taskParameters.provider) {
    case 'github': {
      uri = `https://api.github.com/repos/${userOrCompany}/${projectName}/issues/${issueId}`

      let response: any
      try {
        response = await GithubConnect({ uri, token })
      } catch (e: any) {
        // Without a token GitHub hides private repos behind a 404: ask for GitHub access.
        if (!token && e?.statusCode === 404) throw new GithubAccessRequiredError()
        throw e
      }

      if (!response || !response.title) return false
      const issueDataJsonGithub = response as any
      if (!taskParameters.title) taskParameters.title = issueDataJsonGithub.title
      if (!taskParameters.description) taskParameters.description = issueDataJsonGithub.body

      const programmingLanguagesUri = `https://api.github.com/repos/${userOrCompany}/${projectName}/languages`
      let programmingLanguagesResponse = {}
      try {
        programmingLanguagesResponse = await GithubConnect({ uri: programmingLanguagesUri, token })
      } catch (e) {
        programmingLanguagesResponse = {}
      }

      const languages = Object.keys(programmingLanguagesResponse || {})

      const p = await project(userOrCompany, projectName, userId, 'github')
      const task = await p.createTask(taskParameters)

      // Languages are extra project info; the task is already saved.
      try {
        for (const language of languages) {
          // Check if the language exists
          let programmingLanguage = await currentModels.ProgrammingLanguage.findOne({
            where: { name: language }
          })

          // If it doesn't exist, create it
          if (!programmingLanguage) {
            programmingLanguage = await currentModels.ProgrammingLanguage.create({
              name: language
            })
          }

          // Associate the programming language with the task
          await currentModels.ProjectProgrammingLanguage.create({
            projectId: task.ProjectId,
            programmingLanguageId: programmingLanguage.id
          })
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.log('Could not save the project languages', e)
      }

      // Adding the repo owner as a member is a nice-to-have: the task is already saved,
      // so a failure here must not turn a successful import into an error.
      try {
        await addRepoOwnerAsMember(task, userOrCompany, token)
      } catch (e) {
        // eslint-disable-next-line no-console
        console.log('Could not add the repository owner as a member', e)
      }

      const taskData = task.dataValues
      const userData = await task.getUser()

      if (userData.receiveNotifications) {
        TaskMail.new(userData, taskData)
      }

      // A private issue stays off GitHub: no public "bounty added" comment.
      if (!taskData.private) issueAddedComment(task)
      await notifyNewIssue(taskData, userData)

      return { ...taskData, ProjectId: taskData.ProjectId }
    }

    case 'bitbucket': {
      const response = await requestPromise({
        uri: `https://api.bitbucket.org/2.0/repositories/${userOrCompany}/${projectName}/issues/${issueId}`
      })

      const p = await project(userOrCompany, projectName, userId, 'bitbucket')
      const task = await p.createTask({ ...taskParameters, private: true })
      return task.dataValues
    }

    default: {
      const data = await currentModels.Task.build(taskParameters, {
        include: [currentModels.User, currentModels.Member]
      }).save()
      return data.dataValues
    }
  }
}
