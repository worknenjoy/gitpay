---
layout: doc
lang: en
title: Payment request balance
subtitle: Where Gitpay records refund and dispute costs on older payment requests, and how they're recovered.
description: What the payment request balance on Gitpay is, which payment requests it applies to, what gets debited for refunds and disputes, and how a negative balance is recovered.
tags: service-provider, payment-requests, balance, disputes, refunds
---

Your payment request balance is a ledger of costs from refunds and disputes. You'll find it in **Payment requests → Disputes / refunds**.

## Which payment requests it applies to

| Payment request | Merchant of record | Uses the balance? |
|---|---|---|
| **Direct charge**, every link created now | Your Whop account | No. Refunds and disputes are settled on your Whop account. |
| **Older links**, created before direct charge | Gitpay | Yes. Gitpay handles the refund or dispute, and records the cost here. |

If all your links are direct charge, this page stays empty.

## What gets recorded

For older payment requests:

| Event | What's debited |
|---|---|
| **Refund** | The amount Gitpay can't recover from the processor for that payment. |
| **Dispute opened** | The disputed amount, plus the 8% platform fee, plus the processor's dispute fee ($15 on Whop, or Stripe's fee). |
| **Dispute won** | The amount is credited back. |
| **Early dispute alert** | Whop's alert fee, when Whop charges one. You're notified by email as soon as the alert arrives. |

Each line shows the payment, the reason and the amount.

## How a negative balance is recovered

A negative balance is taken from your next payments on older links before they're transferred to you. If a new payment covers the debt, it's cleared at once. If it only covers part of it, the rest waits until the next transfer goes through.

## Avoiding these costs

- Refund quickly when you can't deliver. A refund costs less than a dispute.
- Agree on the price, scope and refund policy in writing.
- Keep proof of delivery.
- Create new links: they use direct charge, so you manage refunds and disputes on your own account.

## Next steps

{% include related.html pages="disputes-and-refunds,payments,fees" %}
