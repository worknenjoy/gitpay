import { i18nConfigure } from '../../shared/i18n/i18n'
import {
  CLAIM_NOTICE_LIMIT,
  CLAIM_REFUND_AFTER_MONTHS,
  runUnclaimedBounties,
  summarizeUnclaimedBountyResults,
  type UnclaimedBountyAction
} from '../../services/issues/claims/unclaimedBountyService'

const ACTION_LABELS: Record<UnclaimedBountyAction, string> = {
  notified_claim: 'NOTIFIED (contributor on Gitpay reminded to claim, claim_retries incremented)',
  invited_contributor:
    'INVITED (contributor not on Gitpay emailed directly, invite_retries incremented)',
  notified_owner:
    'OWNER NOTIFIED (contributor unreachable, owner asked to invite, invite_retries incremented)',
  skipped_no_recipient: 'NO RECIPIENT (nobody reachable, invite_retries still incremented)',
  waiting_refund_window: `WAITING (notice limit reached, refund after ${CLAIM_REFUND_AFTER_MONTHS} months from first notice)`,
  refunded: 'REFUNDED (orders refunded to sponsors, state closed)',
  refund_failed: 'FAILED (refund; task stays funded, see order comments)',
  notify_failed: 'FAILED (notify)'
}

const notifyUnclaimedBountiesScript = async () => {
  i18nConfigure()
  const results = await runUnclaimedBounties()
  const counts = summarizeUnclaimedBountyResults(results)

  console.log('\n========== Unclaimed bounty run ==========')
  console.log(`Notice limit per flow: ${CLAIM_NOTICE_LIMIT}`)
  console.log(`Refund after: ${CLAIM_REFUND_AFTER_MONTHS} months from first notice`)
  console.log(`Candidates: ${results.length}`)
  console.log(
    'Total amount:',
    results.reduce((sum, { value }) => sum + (value || 0), 0)
  )
  console.log('Outcome counts:', counts)
  console.log('==========================================\n')

  for (const r of results) {
    console.log('------------------- Issue Details -------------------------')
    console.log(`Issue ID: ${r.issueId}`)
    console.log(`Issue Title: ${r.title}`)
    console.log(`Issue Bounty Value: ${r.value}`)
    console.log(`Flow: ${r.flow}`)
    console.log(`Merged PR authors: ${r.prAuthors.join(', ') || '-'}`)
    console.log(`Notices before: ${r.noticesBefore}`)
    if (r.noticesAfter != null) {
      console.log(`Notices after:  ${r.noticesAfter}`)
    }
    console.log(`- ${ACTION_LABELS[r.action]}`)
    if (r.error) {
      console.log(`- Error: ${r.error}`)
    }
    console.log('-----------------------------------------------------------\n')
  }

  console.log('Done. Summary:', counts)
}

notifyUnclaimedBountiesScript().catch((err) => {
  console.error('notify_unclaimed_bounties failed:', err)
  process.exit(1)
})
