---
layout: doc
lang: en
title: Refunds and disputes
subtitle: How to refund a payment, what happens when a customer disputes a charge, and how bounty refunds work.
description: How refunds and disputes work on Gitpay for payment requests and bounties, who pays which fees, and how to avoid chargebacks.
tags: refunds, disputes, payment-requests, bounties
---

A **refund** is money returned to the payer. A **dispute**, or chargeback, is the payer asking their bank to reverse a card payment. Disputes cost more than refunds, so if a customer is unhappy, a refund is usually the better outcome for both of you.

## Refund a payment request payment

1. Go to **Payment requests → Payments** and open the payment.
2. Select **Refund** and confirm.

The customer gets back **the amount they paid, excluding fees**. The processing fee and Gitpay's platform fee aren't returned, because the processor doesn't return them either. In practice the customer gets your net amount for that payment.

The customer gets a confirmation email, and the payment status changes to **Refunded**.

{% include screenshot.html src="/assets/img/docs/pr-payment-refunded.webp" alt="Payment details with the status Refunded and the activity showing payment completed and payment refunded." caption="A refunded payment." narrow="true" %}

### Where the refund comes from

- **Direct charge payments,** all new links: from your Whop balance. Nothing is recorded on your payment request balance.
- **Older links:** Gitpay handles the refund and records any cost on your [payment request balance](/docs/en/payment-request-balance/).

## Disputes on payment requests

### Direct charge payments

Your Whop account is the merchant of record, so disputes are opened against your account and handled on Whop, under Whop's dispute fees. Gitpay emails you when Whop reports a dispute or an early dispute alert.

To respond, send Whop your evidence: the written agreement with the customer (price and scope), the delivered work, and your conversation.

### Older links

Gitpay handles the dispute and records the cost on your payment request balance:

```text
disputed amount + platform fee (8%) + dispute fee ($15 on Whop, or Stripe's fee)
```

If the dispute is won, the amount is credited back. A negative balance is recovered from your next payments.

### Avoiding disputes

- Agree on price, scope and refund policy in writing before you send the link.
- Send links privately to the person paying.
- Keep proof of delivery.
- Refund quickly when you can't deliver.

## Bounty refunds

| Situation | What happens |
|---|---|
| A solution was merged but nobody claimed the bounty | Gitpay emails the pull request author on the 26th of each month. After two reminders, the next run refunds the sponsors. |
| You funded the wrong issue | In **Payments**, use **Transfer bounty** to move your payment to another issue. |
| Anything else, such as an abandoned issue | Email [contact@gitpay.me](mailto:contact@gitpay.me) with the issue link. |

Refunds go back to the original payment method, or to your wallet if you paid from a wallet. The fee added when you funded the bounty isn't refunded.

## Next steps

{% include related.html pages="payment-request-balance,fees,support" %}
