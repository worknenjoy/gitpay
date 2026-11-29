import { findUnclaimedBountiesWithMergedPrs } from '../../queries/issue/bounty/findUnclaimedBountiesWithMergedPrs'

const reportUnclamedBountiesScript = async () => {
  const unclaimedBountiesWithMergedPrs = await findUnclaimedBountiesWithMergedPrs()
  console.log('Unclaimed Bounties with Merged PRs:', unclaimedBountiesWithMergedPrs.length)
  console.log(
    'Total amount of unclaimed bounties with merged PRs:',
    unclaimedBountiesWithMergedPrs.reduce((sum, { issue }) => sum + (Number(issue.value) || 0), 0)
  )
  for (const { issue, mergedPrs, gitpayUsers } of unclaimedBountiesWithMergedPrs) {
    console.log('------------------- Issue Details -------------------------')
    console.log(`Processing Issue ID: ${issue.id} with unclaimed bounty.`)
    console.log(`Issue Title: ${issue.title}`)
    console.log(`Issue URL: ${issue.url}`)
    console.log(`Issue Bounty Value: ${issue.value}`)
    console.log('------------------- Merged PRs Details --------------------')
    for (const pr of mergedPrs) {
      console.log(`- Merged PR URL: ${pr.html_url}`)
      console.log(`- Merged PR Author: ${pr.user.login}`)
    }
    if (gitpayUsers.length > 0) {
      for (const user of gitpayUsers) {
        console.log('------------------- GitPay User Details -------------------')
        console.log(`- GitPay User ID: ${user.id}`)
        console.log(`- GitPay User Email: ${user.email}`)
        console.log(`- GitPay User Username: ${user.username}`)
      }
      console.log(
        `- Claim flow (claim_retries: ${issue.claim_retries ?? 0}; report only — no email/refund)`
      )
    } else {
      console.log('- No GitPay user found for this author.')
      console.log(
        `- Invite flow (invite_retries: ${issue.invite_retries ?? 0}; report only — no email/refund)`
      )
    }
    console.log('-----------------------------------------------------------')
  }
}

reportUnclamedBountiesScript()
