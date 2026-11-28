---
layout: doc
lang: en
title: How payments work
subtitle: Where the money goes for payment requests and bounties, who holds it, and when it moves.
description: How money moves on Gitpay for payment requests and bounties, direct charge versus older links, where funds are held, currencies and settlement times.
tags: payments, fees, payment-requests, bounties
redirect_from:
  - /docs/en/pages/
  - /docs/en/posts/
---

## Payment requests

### Direct charge: every new payment request

Every payment request you create now is a **direct charge** on your own Whop account.

1. The customer pays on the checkout.
2. Whop charges the payment on your account and, in the same charge, sends Gitpay's platform fee to Gitpay.
3. The rest lands in your Whop balance, minus Whop's processing fee.

{% include diagram.html name="payment-request-fees" caption="A $180 payment with direct charge." %}

With direct charge, **your Whop account is the merchant of record**: refunds and disputes for that payment are handled on your account. See [Refunds and disputes](/docs/en/disputes-and-refunds/).

### Older payment requests

Links created before direct charge keep working the old way, with Gitpay as the merchant of record:

1. The customer pays into Gitpay's account.
2. The processor deducts its fee.
3. Gitpay takes 8% of what's left and transfers the rest to your Whop account.

If a card payment hasn't settled yet, the transfer waits. Gitpay retries every night until the funds are available, so the claim can show **Pending** for a few days.

### The fee is fixed per link

The platform fee is saved on each payment request when you create it. If Gitpay's fee changes, existing links keep their rate. To move a link to the current rate, create a new one.

## Bounties

### What the sponsor pays

The plan's fee is added on top of the bounty and shown before paying: 8% for open source, none from $5,000, 18% for private issues. See [Fees and pricing](/docs/en/fees/).

### Where the money is held

When a sponsor pays in advance, Gitpay holds the money until a solution is merged. The issue shows **Funded**, or **Invoice pending** until an invoice is paid. Pledges show as **To pay later** and aren't charged until a solution is accepted.

### What the contributor receives

When a solution is accepted, Gitpay transfers **92% of the paid bounty** to the contributor's payout account. If several sponsors funded the issue, their paid amounts are added together.

{% include diagram.html name="bounty-fees" caption="A $100 open source bounty." %}

## Currencies

Payment requests and bounties are priced in **USD**. You're paid out in the currency of the country you chose when you set up payouts. See [Countries and currencies](/docs/en/countries/).

## Settlement times

| Step | Typical time |
|---|---|
| Card payment pending in your Whop balance | 1–4 days |
| Bounty transfer after a solution is accepted | Immediate, once your payout account is active |
| Payout to your bank | Depends on your payout method and country |

## Next steps

{% include related.html pages="fees,payouts,disputes-and-refunds" %}
