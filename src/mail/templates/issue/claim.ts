import i18n from 'i18n'
// @ts-ignore - jsonwebtoken has no type definitions
import jwt from 'jsonwebtoken'
import request from '../../request'
import { tableContentEmailTemplate, type ActionButton } from '../table-content'
import currencyInfo from '../../../utils/currency/currency-info'

export type ClaimNoticeProgress = { notice: number; limit: number }

const buildInviteVars = (issue: any, pr: any, login?: string) => {
  const currency = 'usd'
  return {
    login: login || pr?.user?.login || '',
    title: issue?.title || '',
    issueUrl: `${process.env.FRONTEND_HOST}/#/task/${issue?.id || ''}`,
    issueOriginalUrl: issue?.url || '',
    prURL: pr?.pull_request?.html_url || pr?.html_url || '',
    signupUrl: `${process.env.FRONTEND_HOST}/#/signup`,
    payoutSettingsUrl: `${process.env.FRONTEND_HOST}/#/profile/payout-settings/bank-account`,
    currencySymbol: currencyInfo[currency as keyof typeof currencyInfo]?.symbol || '',
    amount: String(issue?.value ?? '')
  }
}

const inviteTable = (itemLabel: string, vars: { currencySymbol: string; amount: string }) => ({
  headers: [
    i18n.__('mail.issue.claim.invite.table.item'),
    `<div style="text-align:right">${i18n.__('mail.issue.claim.invite.table.amount')}</div>`
  ],
  rows: [[itemLabel, `<div style="text-align:right">${vars.currencySymbol} ${vars.amount}</div>`]]
})

const ClaimMail: any = {
  notifyUnclaimedBounties: async function (user: any, issue: any, pullRequest: any) {
    const { email, language, receiveNotifications } = user || {}
    if (!receiveNotifications) return

    i18n.setLocale(language || 'en')

    const currency = 'usd'

    const amount = issue.value
    const currencySymbol = currencyInfo[currency as keyof typeof currencyInfo]?.symbol || ''

    const title = issue?.title || ''
    const prURL = pullRequest?.html_url || ''
    const issueOriginalUrl = issue?.url || ''
    const issueUrl = `${process.env.FRONTEND_HOST}/#/task/${issue?.id || ''}`

    const donateToken = jwt.sign(
      { taskId: issue.id, userId: user.id, action: 'donate' },
      process.env.SECRET_PHRASE as string,
      { expiresIn: '30d' }
    )
    const donateUrl = `${process.env.FRONTEND_HOST}/#/task/${issue.id}/donate-to-platform-funds?token=${donateToken}`

    const balanceInfo = i18n.__('mail.issue.claim.balance_info', { currencySymbol, amount })
    const retryWarning = i18n.__('mail.issue.claim.retry_warning')
    const donateCtaText = i18n.__('mail.issue.claim.cta_donate')

    const donateButtonHtml = `<p style="margin: 16px 0 0; text-align: center;"><a href="${donateUrl}" style="font-size: 13px; color: #777; text-decoration: underline;">${donateCtaText}</a></p>`

    try {
      return await request(email, i18n.__('mail.issue.claim.subject'), [
        {
          type: 'text/html',
          value: tableContentEmailTemplate(
            i18n.__('mail.issue.claim.intro', {
              name: user.name || user.username || 'Gitpay User'
            }),
            i18n.__('mail.issue.claim.message', {
              title,
              issueUrl,
              issueOriginalUrl,
              prURL
            }) +
              balanceInfo +
              retryWarning,
            {
              headers: ['Item', '<div style="text-align:right">Amount</div>'],
              rows: [
                [
                  i18n.__('mail.issue.claim.item'),
                  `<div style="text-align:right">${currencySymbol} ${amount}</div>`
                ]
              ]
            },
            i18n.__('mail.issue.claim.details', {
              title,
              prURL,
              issueUrl
            }),
            {
              link: issueUrl,
              text: i18n.__('mail.issue.claim.cta')
            } as ActionButton,
            i18n.__('mail.issue.claim.footer') + donateButtonHtml
          )
        }
      ])
    } catch (error) {
      console.error('Error sending unclaimed bounty email:', error)
    }
  },

  notifyDonatedBountyToGitpay: async function (user: any, issue: any) {
    const { email, language, receiveNotifications } = user || {}
    if (!receiveNotifications) return

    i18n.setLocale(language || 'en')

    const currency = 'usd'
    const amount = issue.value
    const currencySymbol = currencyInfo[currency as keyof typeof currencyInfo]?.symbol || ''
    const title = issue?.title || ''
    const issueUrl = `${process.env.FRONTEND_HOST}/#/task/${issue?.id || ''}`

    try {
      return await request(email, i18n.__('mail.issue.claim.donated.subject'), [
        {
          type: 'text/html',
          value: tableContentEmailTemplate(
            i18n.__('mail.issue.claim.donated.intro', {
              name: user.name || user.username || 'Gitpay User'
            }),
            i18n.__('mail.issue.claim.donated.message', {
              title,
              issueUrl,
              currencySymbol,
              amount
            }),
            {
              headers: ['Item', '<div style="text-align:right">Amount</div>'],
              rows: [
                [
                  i18n.__('mail.issue.claim.donated.item'),
                  `<div style="text-align:right">${currencySymbol} ${amount}</div>`
                ]
              ]
            },
            i18n.__('mail.issue.claim.donated.footer')
          )
        }
      ])
    } catch (error) {
      console.error('Error sending donated bounty email:', error)
    }
  },
  /**
   * Flow B fallback: the merged-PR author is not on Gitpay and we found no email for them,
   * so ask the task owner to invite them.
   */
  notifyOwnerContributorNotOnGitpay: async function (
    owner: any,
    issue: any,
    pr: any,
    { notice, limit }: ClaimNoticeProgress
  ) {
    const { email, language, receiveNotifications } = owner || {}
    if (!receiveNotifications) return

    i18n.setLocale(language || 'en')

    const vars = buildInviteVars(issue, pr)

    try {
      return await request(email, i18n.__('mail.issue.claim.ownerInvite.subject'), [
        {
          type: 'text/html',
          value: tableContentEmailTemplate(
            i18n.__('mail.issue.claim.ownerInvite.intro', {
              name: owner.name || owner.username || 'Gitpay User'
            }),
            i18n.__('mail.issue.claim.ownerInvite.message', vars),
            inviteTable(i18n.__('mail.issue.claim.ownerInvite.item', vars), vars),
            i18n.__('mail.issue.claim.ownerInvite.invite', vars) +
              i18n.__('mail.issue.claim.ownerInvite.notice', {
                notice: String(notice),
                limit: String(limit)
              }),
            {
              link: vars.prURL || vars.issueUrl,
              text: i18n.__('mail.issue.claim.ownerInvite.cta')
            } as ActionButton,
            i18n.__('mail.issue.claim.ownerInvite.taskLink', vars) +
              i18n.__('mail.issue.claim.ownerInvite.footer')
          )
        }
      ])
    } catch (error) {
      console.error('Error sending owner invite email for unclaimed bounty:', error)
    }
  },

  /**
   * Flow B: the merged-PR author is not on Gitpay; email them directly (address found on
   * their public GitHub profile or commits) to join Gitpay and claim the bounty.
   * `recipient` is user-shaped: { email, username, name?, language? }.
   */
  notifyContributorNotOnGitpay: async function (
    recipient: any,
    issue: any,
    pr: any,
    { notice, limit }: ClaimNoticeProgress
  ) {
    const { email, language } = recipient || {}
    if (!email) return

    i18n.setLocale(language || 'en')

    const vars = buildInviteVars(issue, pr, recipient?.username)

    try {
      return await request(email, i18n.__('mail.issue.claim.contributorInvite.subject'), [
        {
          type: 'text/html',
          value: tableContentEmailTemplate(
            i18n.__('mail.issue.claim.contributorInvite.intro', vars),
            i18n.__('mail.issue.claim.contributorInvite.message', vars),
            inviteTable(i18n.__('mail.issue.claim.contributorInvite.item', vars), vars),
            i18n.__('mail.issue.claim.contributorInvite.steps', vars) +
              i18n.__('mail.issue.claim.contributorInvite.notice', {
                notice: String(notice),
                limit: String(limit)
              }),
            {
              link: vars.issueUrl,
              text: i18n.__('mail.issue.claim.contributorInvite.cta')
            } as ActionButton,
            i18n.__('mail.issue.claim.contributorInvite.footer')
          )
        }
      ])
    } catch (error) {
      console.error('Error sending contributor invite email for unclaimed bounty:', error)
    }
  }
}

export default ClaimMail
