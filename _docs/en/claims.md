---
layout: doc
lang: en
title: Claims
subtitle: A claim is the record of money owed to you, from a bounty you solved or a payment request that was paid.
description: What claims are on Gitpay, how they're created for bounties and payment requests, claim statuses, and how a claim becomes a payout.
tags: claims, payouts, contributor, payment-requests
---

A **claim** is created when money is owed to you:

- **for bounties,** when your solution is accepted and the bounty is transferred to you;
- **for payment requests,** when a customer pays one of your links.

Claims are in **Receive payments → My claims**, in two tabs: **Claims for bounties** and **Claims for payment requests**. Open one to see its value, transfer method, status, and the issue or payment request it came from.

{% include screenshot.html src="/assets/img/docs/claims-summary.webp" alt="A claims summary with totals for bounties and for payment requests." caption="Your claims summary on the dashboard." %}

## From claim to bank account

{% include diagram.html name="money-path" %}

1. **Claim:** the money is assigned to you.
2. **Transfer:** it moves to your payout account, your Whop balance.
3. **Payout:** you withdraw it to your bank, card or wallet. See [Payouts](/docs/en/payouts/).

For payment requests created with direct charge, which is all new ones, steps 1 and 2 happen at the moment of payment: the money is charged directly on your Whop account.

## Statuses for payment request claims

| Status | Meaning |
|---|---|
| **Pending** | The customer paid, but the funds are still settling. Gitpay retries the transfer every night until they're available, usually 1–4 days for cards. This applies to older payment requests. |
| **Created** | The transfer to your Whop account was made. |
| **Reversed** | The payment was refunded after the transfer. |

## Why don't I have claims?

- **No active payout account:** the Claims page asks you to activate it. See [Set up payouts](/docs/en/whop-payout-setup/).
- **The solution wasn't accepted yet:** check the solution's checks on the issue page. See [Submit a solution](/docs/en/pull-requests/).

## Next steps

{% include related.html pages="payouts,payments,whop-payout-setup" %}
