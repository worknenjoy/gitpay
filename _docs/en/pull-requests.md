---
layout: doc
lang: en
title: Submit a solution
subtitle: Send your merged pull request to Gitpay. If it passes the checks, the bounty is transferred to you automatically.
description: How to submit a pull request as a solution on Gitpay, the five checks Gitpay runs on GitHub, payout statuses, and how to fix a failing check.
tags: contributor, pull-requests, solutions, bounties
---

When your pull request solves a funded issue, you send it to Gitpay as a **solution**. Gitpay checks it on GitHub, and if everything is right, pays you.

## Send a solution

1. Open the issue on Gitpay and select **Send solution**.
2. Paste the pull request URL, or pick it from **My pull requests** if you're connected to GitHub.
3. Gitpay runs the checks and shows the result of each one.
4. Select **Send solution**.

{% include screenshot.html src="/assets/img/docs/solution-checklist.webp" alt="The solution checklist with every check passed: bounty available, connected to GitHub, author of the pull request, merged, issue closed, issue referenced." caption="A solution that passes every check." %}

You can send a solution before the pull request is merged. It shows **Waiting for merge**, and you can edit it to run the checks again once it's merged.

## The checks

{% include diagram.html name="solution-check" %}

| Check | How to pass it |
|---|---|
| **You're connected to GitHub** | Sign in to Gitpay with GitHub. |
| **You're the author of the pull request** | Submit a pull request you opened, from the GitHub account you signed in with. |
| **The pull request was merged** | It must be merged, not just closed, into the **same repository** as the issue. |
| **The issue is referenced** | Mention the issue in the description: `Fixes #123` or the full issue URL. |
| **The issue is closed on GitHub** | `Fixes #123` closes it automatically on merge. |

Gitpay also shows whether **the bounty is available**. If there's no bounty yet, you can still send the solution and request payment from the maintainer.

## Payout status

| Status | Meaning |
|---|---|
| **Ready to pay** | All checks pass. The bounty is transferred. |
| **Waiting for merge** | The pull request isn't merged yet. Payment happens on merge. |
| **Not eligible** | One or more checks fail. |

When the bounty is transferred, you receive 92% of the paid bounty in your payout balance, and a claim appears in **My claims**. See [Claims](/docs/en/claims/).

The issue's **Solutions** tab lists every solution sent, with its pull request state and payout status.

{% include screenshot.html src="/assets/img/docs/solutions-sent.webp" alt="The solutions sent drawer with two pull requests: one merged and ready to pay, one open and waiting for merge." caption="Solutions sent for an issue." narrow="true" %}

## If something fails

- **"Your account needs to be updated to receive payments":** your payout account isn't active. Finish [setting up payouts](/docs/en/whop-payout-setup/), then edit and resend the solution.
- **A check you expected to pass fails:** compare your pull request with the table above. The most common causes are a pull request merged into a fork instead of the original repository, and a description that doesn't reference the issue.

## If you forget to submit

If your pull request was merged but you never submitted it, Gitpay emails you on the 26th of each month. After two reminders, the bounty is refunded to the sponsors. Submit as soon as your pull request is merged.

## Next steps

{% include related.html pages="claims,payouts,git-workflow" %}
