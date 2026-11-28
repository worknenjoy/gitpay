---
layout: doc
lang: en
title: Payouts
subtitle: Move money from your Whop balance to your bank, debit card or USDC wallet, when you want or on a schedule.
description: How to request a payout on Gitpay, set up automatic withdrawals, track payout statuses, and understand how money reaches your balance.
tags: payouts, whop, withdrawals
---

A payout moves money from your Whop balance to the payout method you set up on Whop. You need an active payout account first; see [Set up payouts](/docs/en/whop-payout-setup/).

## How money reaches your balance

| Source | When it reaches your Whop balance |
|---|---|
| Payment request, direct charge | At payment, as **pending**. Card payments usually become **available** after 1–4 days. |
| Payment request, older links | When Gitpay transfers your net amount, once its funds settle. Gitpay retries every night. |
| Bounty | When your solution is accepted and Gitpay transfers the bounty. |

Only the **available** balance can be paid out.

## Request a payout

1. Go to **Receive payments → My payouts**.
2. Select **Request payout**.
3. Enter the amount, or select **Use total balance**.
4. Confirm that you agree to withdraw this amount to your payout method on Whop.

{% include screenshot.html src="/assets/img/docs/payout-request.webp" alt="The Request a new payout drawer showing the available balance, a Use total balance button, an amount field and a confirmation checkbox." caption="Requesting a payout." narrow="true" %}

Gitpay creates a withdrawal on Whop. Whop may charge a withdrawal fee that depends on your payout method and country. Gitpay doesn't add a fee on payouts.

## Automatic withdrawals

Instead of requesting each payout, Whop can withdraw your balance on a schedule: daily, weekly or monthly. Set it up on Whop with **Manage on Whop**. Gitpay shows the schedule and the next run date on your dashboard.

{% include screenshot.html src="/assets/img/docs/whop-withdrawal.webp" alt="The Whop portal with the total balance, a Withdraw button, a menu with automatic withdrawals, and a completed withdrawal to a bank." caption="Withdrawals and automatic withdrawals in the Whop portal." %}

## Track your payouts

**My payouts** lists every payout, newest first, with its amount, status, method, creation date and arrival date. Open one to see its reference number. Gitpay checks Whop for updates every hour.

| Status | Meaning |
|---|---|
| **Pending** | Requested, not sent yet. |
| **In transit** | On its way to your bank. |
| **Paid** | Arrived. |
| **Failed** | Didn't go through. Check your payout method on Whop and try again. |
| **Canceled** | Canceled before it was sent. |

{% include screenshot.html src="/assets/img/docs/payout-details.webp" alt="Payout details: status completed, transfer method Whop, amount, payout ID and creation date." caption="The details of a payout." narrow="true" %}

## Claims and payouts

A **claim** is money owed to you: a bounty you were paid for, or a payment request that was paid. A **payout** is money leaving your balance for your bank. You can have claims without payouts if you haven't withdrawn yet. See [Claims](/docs/en/claims/).

## Older Stripe accounts

If you still have a Stripe payout account, payouts follow the schedule in **Payout settings → Bank account → Payout schedule**: automatic (daily, weekly or monthly) or manual.

## Next steps

{% include related.html pages="claims,whop-payout-setup,disputes-and-refunds" %}
