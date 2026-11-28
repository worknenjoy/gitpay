---
layout: doc
lang: en
title: Get started as a service provider
subtitle: From sign-up to your first payment in about 15 minutes. Most of it is identity verification.
description: Create a Gitpay account, set up payouts with Whop, create your first payment request and get paid by card. A quick start for freelancers and service providers.
tags: getting-started, service-provider, payment-requests
---

Payment requests are for anyone who delivers digital work: development, design, illustration, consulting, writing, video. You send a link, your customer pays by card, and the money lands in your payout balance.

<div class="stat-row">
<div class="stat"><b>5%</b><span>platform fee per payment</span></div>
<div class="stat"><b>No account</b><span>needed for your customer</span></div>
<div class="stat"><b>100+</b><span>countries for payouts</span></div>
</div>

## 1. Create your account

Sign up at [gitpay.me](https://gitpay.me) with your email and a password, or with GitHub or Bitbucket. If you sign up with email, open the verification link Gitpay sends you before you continue.

You don't need GitHub for payment requests. You only need it to [import a pull request](/docs/en/delivering-work/).

## 2. Choose the Provider role

In your profile, select **Provider**, "You provide a service and need to request payments", and save. Your dashboard now shows your payment links, revenue and claims.

## 3. Set up payouts

You can't create a payment request until your payout account is active, because Gitpay creates the checkout under your own account.

1. Open **Payout settings** and choose the **Whop** tab.
2. Choose your country. This sets your payout currency.
3. Select **Set up on Whop**, verify your identity, and add a payout method: bank transfer, debit card or USDC.
4. Back on Gitpay, the status shows **PAYOUTS ACTIVE** once Whop has approved the account and a payout method is on file.

Details and troubleshooting: [Set up payouts](/docs/en/whop-payout-setup/).

## 4. Create your first payment request

1. Go to **Payment requests → Payment links** and select **Create payment request**.
2. Enter a title, a description and an amount in USD, or turn on **Custom amount** to let the customer choose.
3. Select **Create payment request**. Gitpay gives you the payment link.

{% include screenshot.html src="/assets/img/docs/pr-new.webp" alt="The New Payment Request drawer with tabs for basic info, settings and attach files, and fields for title, description and amount." caption="Creating a payment request." narrow="true" %}

Every field and setting is explained in [Create a payment request](/docs/en/service-provider/).

## 5. Send the link and get paid

Copy the link and send it to your customer however you normally talk to them. When they pay:

- you get an email with the amount and the customer's name and email;
- the payment appears in **Payment requests → Payments**, with the fees and your net amount;
- the money lands in your Whop balance. Card payments are usually **pending** for 1–4 days before they're **available**.

Then request a payout: [Payouts](/docs/en/payouts/).

{% include screenshot.html src="/assets/img/docs/dash-provider.webp" alt="The service provider dashboard with total revenue, payments, customers and payment links, plus payments received and a get-started checklist." caption="The service provider dashboard." url="gitpay.me/#/profile" %}

<div class="callout warning" markdown="1">

**Agree on the terms first.** Gitpay processes the payment; it doesn't know what you agreed to deliver. Agree on the price, the deliverable and your refund policy in writing before you send the link. If a customer disputes a charge, that agreement and proof of delivery are your evidence. See [Refunds and disputes](/docs/en/disputes-and-refunds/).

</div>

## Next steps

{% include related.html pages="service-provider,checkout,fees" %}
