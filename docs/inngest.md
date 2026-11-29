# Inngest (scheduled jobs and workflows)

Gitpay is moving scheduled jobs and lifecycle workflows from in-process `cron` jobs ([src/crons/cron.ts](../src/crons/cron.ts)) to [Inngest](https://www.inngest.com).

The function code lives in this repo under [src/inngest/](../src/inngest/) and runs inside the Express app at `/api/inngest`. Inngest (Cloud, or the local Dev Server) only stores events and state, keeps the schedule, and calls that endpoint when a function or step should run.

## What runs on Inngest today

| Function | Triggers | Replaces |
|---|---|---|
| `sync-stats` ([syncStats.ts](../src/inngest/functions/syncStats.ts)) | cron `0 0 * * *` UTC, event `stats/sync.requested` | `TaskCron.syncStats` in `dailyJob` |
| `unclaimed-bounties` ([unclaimedBounties.ts](../src/inngest/functions/unclaimedBounties.ts)) | cron `0 9 1 * *` UTC (1st of the month), event `bounties/unclaimed.requested` | `TaskCron.notifyUnclaimedBounties` in `monthlyJobNotifyUnclaimedBounties` |

Everything is behind `INNGEST_ENABLED`:
- **unset or `false`:** `/api/inngest` is not mounted and the legacy cron runs these jobs, exactly as before.
- **`true`:** `/api/inngest` is mounted, Inngest owns these jobs, and the legacy cron skips them, so nothing runs twice.

## Local development

1. Add these to `.env`:
   ```
   INNGEST_ENABLED=true
   INNGEST_DEV=1
   ```
2. Start the API: `npm run start:dev` (port 3000).
3. Start the Dev Server in another terminal:
   ```bash
   npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
   ```
4. Open http://localhost:8288. Under **Functions** you should see `sync-stats`. Send the event `stats/sync.requested` (or click **Invoke**) and follow the run's steps (`sync-info`, then `mail-new-users`) under **Runs**.

## Production (Inngest Cloud)

1. Create an app in Inngest Cloud (the free Hobby plan is enough to start) and copy the event key and signing key.
2. Set the Heroku config vars `INNGEST_ENABLED=true`, `INNGEST_EVENT_KEY`, and `INNGEST_SIGNING_KEY`.
3. Deploy, then in the Inngest dashboard go to **Apps → Sync new app** and enter `https://<api-host>/api/inngest`. Sync again after deploys that add or change functions.
4. **Rollback:** set `INNGEST_ENABLED=false`. The legacy cron takes the jobs back.

## Adding a function

1. Create it in `src/inngest/functions/`, keeping the handler exported separately so it can be unit-tested with a fake `step` (see [test/api/inngest/syncStats.test.ts](../test/api/inngest/syncStats.test.ts)).
2. Register it in [src/inngest/index.ts](../src/inngest/index.ts).
3. If it replaces a cron job, skip that job in `cron.ts` when `isInngestEnabled()` is true.

SDK note: the Inngest Dev Server and Cloud refuse to sync apps on SDK versions below 3.54.0. The SDK (`inngest@3.54.x`) needs TypeScript 5.8 or newer, so the repo's TypeScript is pinned to 5.8.3.

## Unclaimed bounties workflow

Each month `unclaimed-bounties` processes funded, unpaid bounties (`state = funded`, issue closed, no transfer) whose linked PR was merged. Each issue runs as its own step (`process-issue-<id>`), so a retry never re-sends an email.

- **Flow A, contributor on Gitpay** (a merged-PR author matches a Gitpay user): sends `ClaimMail.notifyUnclaimedBounties` and counts it in `claim_retries` / `claim_first_notified_at`.
- **Flow B, contributor not on Gitpay**: looks up the contributor's email on GitHub (public profile, then PR commits, ignoring noreply addresses) and sends `ClaimMail.notifyContributorNotOnGitpay`. If no email is found, it sends `ClaimMail.notifyOwnerContributorNotOnGitpay` to the task owner instead. It counts in `invite_retries` / `invite_first_notified_at`.
- The flow is not stored: it is worked out from the query on every run. When the contributor joins Gitpay, the task moves to Flow A, whose counters start at 0.
- **Refund:** after 3 notices in the current flow, once 3 months have passed since that flow's first notice, `refundUnclaimedBountyOrders` refunds every paid order (Stripe, PayPal, wallet, Whop). It closes the task only if all refunds succeed. Whop refunds return the bounty minus Whop's non-refundable processing fee, and the Gitpay fee stays reserved (`refundWhopPayment`).
- Manual run: `npm run scripts:issue:notify_unclaimed_bounties`. Report only: `npm run script:issue:report_unclaimed_bounties`.
