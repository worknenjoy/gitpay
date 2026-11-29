---
layout: doc
lang: en
title: Set up payouts
subtitle: Connect a Whop payout account once to receive money from payment requests and bounties.
description: How to set up a Whop payout account on Gitpay, verify your identity, add a payout method, read your account status and fix common problems.
tags: payouts, whop, account, verification
---

To receive money on Gitpay, from payment requests or bounties, you need an active payout account. Gitpay uses [Whop](https://whop.com) for this. Whop verifies your identity, handles tax forms, and sends money to your bank account, debit card or USDC wallet. Gitpay never stores your bank details.

{% include screenshot.html src="/assets/img/docs/payout-provider.webp" alt="The Whop payout card: payouts to 100+ countries and 30+ currencies, bank transfer, debit card or USDC, identity and tax forms handled on Whop, and a Set up on Whop button." caption="Whop is the payout provider for new accounts." %}

## Set up your account

1. Open **Payout settings** and choose the **Whop** tab.
2. **Choose your country** and continue. Your country sets your payout currency. Gitpay creates a Whop account for you, under the Gitpay platform, with your name and email.
   - If a Whop account already exists for your verified email, Gitpay asks whether to link it instead.
3. Select **Set up on Whop**. On Whop you:
   - verify your identity, with your legal name and documents;
   - add a payout method: bank transfer, debit card or USDC.
4. When you finish, Whop sends you back to Gitpay with "Account verification submitted".

## Account status

{% include screenshot.html src="/assets/img/docs/payout-active.webp" alt="Payout settings with the status Payouts active, a note that everything Whop needs is in place, and the identity, payout method and schedule sections." caption="An active payout account." url="gitpay.me/#/profile/payout-settings" %}

| Status | Meaning | What to do |
|---|---|---|
| **PAYOUTS ACTIVE** | Verified, with a payout method on file. You can create payment requests and receive bounties. | Nothing. |
| **VERIFICATION REQUIRED** | Whop still needs information from you. | Select **Complete verification** and finish on Whop. |
| **PENDING** | You submitted everything and Whop is reviewing it. | Wait, or select **Check status on Whop**. |
| **REJECTED** | Whop flagged a problem with the account. | Select **Resolve on Whop**. |

Your account is active only when **both** are true: Whop approved it for payouts, and it has at least one payout method. Verification alone isn't enough.

{% include screenshot.html src="/assets/img/docs/payout-pending.webp" alt="Payout settings with the status Pending and a notice that Whop hasn't marked the account as active for payouts yet." caption="A pending account. Whop is still reviewing it." url="gitpay.me/#/profile/payout-settings" %}

If your verification link expires, open **Payout settings** again and continue. What you already submitted is kept.

## What you see on Gitpay

- **Identity and business:** your legal name, email, account type and Whop company.
- **Payout method:** the methods on file on Whop. Bank details are stored only on Whop.
- **Payout schedule:** manual or automatic withdrawals.
- **Balances:** **Available** can be paid out now, **Pending** is still settling, **Reserve** is held by Whop.

To change your payout method, schedule or identity details, select **Manage on Whop**.

{% include screenshot.html src="/assets/img/docs/payout-method.webp" alt="Payout settings showing the payout method section with bank accounts managed on Whop." caption="Payout methods are managed on Whop." url="gitpay.me/#/profile/payout-settings" %}

## Disconnect

**Disconnect Whop account** removes the link between Gitpay and your Whop company. Whop keeps your bank and identity data. You can reconnect later by choosing a country again.

## Stripe and PayPal

Before Whop, Gitpay paid out through Stripe Connect and PayPal.

- **Stripe:** new Stripe payout accounts can't be created. Existing ones keep paying out on their schedule until they're moved to Whop; support will contact you about the move.
- **PayPal:** You can receive payments in your Paypal using Whop.
- **Pix(Brazil):** You can also set up your Pix in Brazil on Whop connected to Gitpay.

## Next steps

{% include related.html pages="payouts,countries,payments" %}
