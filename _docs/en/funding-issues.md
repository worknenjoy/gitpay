---
layout: doc
lang: en
title: Payment methods
subtitle: Pay a bounty by card, invoice or wallet, or pledge to pay later.
description: The ways sponsors can pay for bounties on Gitpay, card, invoice, wallet and pay later, and how to manage invoices, transfers and payment statuses.
tags: sponsor, payments, invoice, wallet, card
redirect_from:
  - /docs/en/usage/
---

| Method | Charged | Best for |
|---|---|---|
| **Credit card** | Now | Funding an issue right away |
| **Invoice** | When you pay the invoice, by bank transfer | Companies that pay against an invoice |
| **Wallet** | Now, from funds you added earlier | Funding many issues from one balance |
| **Pay later** | When a solution is accepted | Issues you're not sure will be solved |

## Credit card

Charged now on a secure checkout. The bounty is funded right away and shows as **Paid in advance**. Select **Add coupon** if you have a discount code.

## Invoice

For companies that pay by bank transfer. Gitpay emails you an invoice for the bounty plus the fee. The issue shows **Invoice pending** until the payment arrives, then switches to paid.

{% include screenshot.html src="/assets/img/docs/add-bounty-invoice.webp" alt="The Add a bounty drawer with Invoice selected, a notice to update invoice settings, and the billing information that will appear on the invoice." caption="Paying by invoice uses the details in your invoice settings." narrow="true" %}

Before your first invoice, fill in **Invoice settings** in your account: the name, business name and address printed on the invoice.

{% include screenshot.html src="/assets/img/docs/invoice-settings.webp" alt="The Invoice Settings page with personal or business details and address fields." caption="Invoice settings." url="gitpay.me/#/profile/invoice-settings" %}

Your invoices are in **Payments**, where you can **Download invoice** or **Pay invoice**.

## Wallet

A wallet holds funds you add in advance, so you can fund several issues without paying each one separately. The drawer shows your wallet balance and the total to pay with the fee. See [Wallets](/docs/en/wallets/).

{% include screenshot.html src="/assets/img/docs/add-bounty-wallet.webp" alt="The Add a bounty drawer with Wallet selected, showing the wallet balance and a button to pay from it." caption="Paying from a wallet." narrow="true" %}

## Pay later

A pledge: nothing is charged now. It shows on the issue as **To pay later**. When a solution is accepted, you're asked to pay, and you choose card, invoice or wallet then.

Pledges are useful when you're not sure an issue will be solved. Contributors can see the difference between paid and pledged money, so a bounty paid in advance attracts contributors more reliably.

## Manage your payments

**Payments** lists every bounty payment with its status. From there you can:

- open the payment details;
- **Download invoice** or **Pay invoice**;
- **Transfer bounty** to move your payment to another issue.

| Status | Meaning |
|---|---|
| **Open** | Created, waiting for payment. |
| **Payment completed successfully** | Paid. |
| **Payment failed** | The charge didn't go through. Try again or use another method. |
| **Payment canceled** | Canceled before it was paid. |
| **Payment expired** | Not paid in time. |
| **Payment refunded** | Refunded to you. |

## PayPal

PayPal is no longer offered for new bounties. Older PayPal payments still show in your payment list.

## Next steps

{% include related.html pages="wallets,sponsor,disputes-and-refunds" %}
