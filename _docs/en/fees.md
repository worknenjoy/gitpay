---
layout: doc
lang: en
title: Fees and pricing
subtitle: Every fee Gitpay charges, with worked examples. No monthly plans, no setup fees.
description: Gitpay fees for payment requests and bounties, open source and private plans, payouts, refunds and disputes, with worked examples.
tags: fees, pricing, payments, bounties, payment-requests
---

Gitpay is free to join. You pay a fee only when money moves.

<div class="stat-row">
<div class="stat"><b>5%</b><span>per payment request payment</span></div>
<div class="stat"><b>8%</b><span>on open source bounties</span></div>
<div class="stat"><b>0%</b><span>on bounties of $5,000 or more</span></div>
<div class="stat"><b>18%</b><span>on private issue bounties</span></div>
</div>

## Payment requests

| Link type | Gitpay fee | Plus |
|---|---|---|
| **Direct charge**, all new links | 5% of the amount the customer paid | The processor's fee |
| **Older links** | 8% of the amount after the processor's fee | — |

**Example:** your customer pays $180 on a new link.

| | |
|---|---|
| Customer paid | $180.00 |
| Platform fee (5%) | −$9.00 |
| Processing fee | Depends on the payment method and the customer's country |
| **You receive** | $171.00 minus the processing fee |

The exact processing fee for each payment is in **Payment requests → Payments → View details**.

## Bounties

| Plan | For | Sponsor fee |
|---|---|---|
| **Open source** | Public repositories | 8% added to the bounty |
| **Open source**, $5,000 or more | Public repositories | None |
| **Private** | Private repositories | 18% added to the bounty |

When the bounty is paid out, the contributor receives **92%** of it.

**Example:** a $100 open source bounty.

| | |
|---|---|
| Sponsor pays | $108.00 ($100 + 8%) |
| Contributor receives | $92.00 (92% of $100) |

{% include diagram.html name="bounty-fees" %}

Offers follow the same plans: when an offer is accepted, the plan's fee is added to what the owner pays.

## Wallets

Adding funds to a wallet has no fee. The bounty plan's fee applies when you fund an issue from the wallet.

## Payouts

Gitpay doesn't charge for payouts. Whop may charge a withdrawal fee, which depends on your payout method and country.

## Refunds and disputes

- **Refunds:** the processing fee and Gitpay's fee on a payment request aren't returned, because the processor doesn't return them either. On bounties, the fee added when you funded isn't refunded.
- **Disputes on older payment requests:** the disputed amount, the 8% platform fee and the processor's dispute fee are recorded on your [payment request balance](/docs/en/payment-request-balance/).
- **Disputes on direct charge payments** are handled on your Whop account, under Whop's fees.

## Next steps

{% include related.html pages="payments,payouts,disputes-and-refunds" %}
