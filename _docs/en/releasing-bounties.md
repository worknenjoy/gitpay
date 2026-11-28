---
layout: doc
lang: en
title: How bounties are paid out
subtitle: Nobody presses a release button. A merged pull request that passes Gitpay's checks triggers the payment.
description: What triggers a bounty payout on Gitpay, the checks Gitpay runs on GitHub, issue states, and what happens to unclaimed and unsolved bounties.
tags: bounties, payouts, maintainer, sponsor
---

## What triggers the payment

{% include diagram.html name="solution-check" caption="All five must be true for the bounty to be paid." %}

The contributor sends the pull request URL as a solution on the issue page. Gitpay checks GitHub:

1. The contributor is signed in to Gitpay with GitHub.
2. They authored the pull request, with that GitHub account.
3. The pull request is merged into the issue's repository.
4. The pull request references the issue.
5. The issue is closed on GitHub.

If every check passes, Gitpay assigns the issue to them, if it wasn't already, and transfers the bounty to their payout account.

**For maintainers, merging is the approval.** Review the pull request before you merge it.

## What the contributor receives

92% of the bounty that was paid. Only money that was actually paid is transferred. For pledges marked **To pay later**, the sponsor is asked to pay when the solution is accepted.

If the contributor's payout account isn't active yet, the transfer waits. They're asked to finish setting it up, then send the solution again.

## Issue states

{% include diagram.html name="issue-states" %}

| State | When |
|---|---|
| **Created** | Imported, with no bounty yet. |
| **Funded** | A sponsor paid a bounty. |
| **Claimed** | A solution was accepted and the transfer started. |
| **Completed** | The bounty was transferred to the contributor. |
| **Closed** | Closed on Gitpay, for example after a refund. |

{% include screenshot.html src="/assets/img/docs/issue-paid-out.webp" alt="An issue page in the Completed state, with the bounty paid out." caption="An issue after the bounty was paid out." url="gitpay.me/#/task/1234" %}

## When a solution is merged but not claimed

Sometimes a pull request is merged and the issue closes, but the author never sends the solution.

1. On the 26th of each month, Gitpay emails the pull request author to remind them to claim the bounty.
2. After two reminders, the next run refunds the bounty to the sponsors.

Separately, every week Gitpay comments on GitHub issues that are closed with an unpaid bounty, so the author sees the reminder where they work.

## When nobody solves the issue

Email [contact@gitpay.me](mailto:contact@gitpay.me) with the issue link to get the bounty refunded, or use **Transfer bounty** in **Payments** to move it to another issue. See [Refunds and disputes](/docs/en/disputes-and-refunds/).

## Next steps

{% include related.html pages="pull-requests,disputes-and-refunds,claims" %}
