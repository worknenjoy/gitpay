---
layout: doc
lang: en
title: Create a payment request
subtitle: A reusable payment link with a title, a description and a price. Every field and setting, explained.
description: How to create, send and manage payment requests on Gitpay, including custom amounts, delivery instructions, listing on your profile and editing links.
tags: service-provider, payment-requests, payment-links
---

A payment request is a reusable payment link. You create it on Gitpay, send it to a customer, and they pay by card. Your payout account must be active first; see [Get started as a service provider](/docs/en/getting-started-service-provider/).

{% include diagram.html name="payment-request-flow" %}

## Create a payment request

Go to **Payment requests → Payment links → Create payment request**.

### Basic info

| Field | What it does |
|---|---|
| **Title** | Shown to the customer on the checkout. Name the service, for example "Logo design, 3 concepts". |
| **Description** | Shown to the customer. Describe what they're paying for. |
| **Amount** | The price in USD. Not used when **Custom amount** is on. |
| **Custom amount** | The customer types the amount. Use it when the price differs per customer, for tips, or for deposits. |

### Settings

{% include screenshot.html src="/assets/img/docs/pr-settings.webp" alt="The Settings tab with toggles for deactivate after payment, send email notification with instructions, and list on profile." caption="Payment request settings." narrow="true" %}

| Setting | Default | What it does |
|---|---|---|
| **Deactivate after payment** | Off | The link stops accepting payments after the first one. Use it for one-off jobs. |
| **Send email notification with instructions on payment** | Off | After paying, the customer gets an email with the instructions you write: next steps, delivery details, how to reach you. |
| **List on profile** | Off | Shows the link on your public Gitpay profile, so anyone who visits it can pay. |
| **Active** | On | When off, the link can't be paid. |

**Attach files**, to deliver files automatically after payment, is marked as coming soon.

### When you save

Gitpay creates the product and checkout on your Whop account and gives you the link. The platform fee in effect at that moment, currently 5%, is saved on the link and applies to every payment it receives, even if Gitpay's fee changes later.

## Send it

Copy the link and send it privately to the person who pays: in an email, a chat message, a DM, an invoice you already send. Your customer doesn't need a Gitpay account. See [What your customer sees](/docs/en/checkout/).

## After a payment

You get an email with the amount and the customer's details. In **Payment requests → Payments**, open a payment to see:

- **Customer paid:** the gross amount;
- **Processing fee:** the processor's fee;
- **Platform fee (5%):** Gitpay's fee;
- **Net amount:** what you receive. It shows **Pending** until Whop reports the final amount.

{% include screenshot.html src="/assets/img/docs/pr-payment-details.webp" alt="Payment details: customer paid $100, processing fee, platform fee 5%, net amount, status Paid, customer email and payment ID." caption="The breakdown of a payment." narrow="true" %}

## Manage your links

From **Payment links**, use **Actions** on any link to:

- edit the **title** and **description**;
- turn **Active** on or off, for example if a link was shared with the wrong person;
- change settings such as **List on profile** or the instructions email.

You can't change the amount, or switch between fixed and custom amount, on an existing link. Create a new one and deactivate the old one.

## Show your links on your profile

Links with **List on profile** on appear on your public profile, with their price, how many times they were paid, and a **Pay** button. Share your profile link as a simple storefront.

{% include screenshot.html src="/assets/img/docs/profile-provider.webp" alt="A public profile with a list of payment links, each with a title, description, price, number of payments and a Pay button." caption="Payment links listed on a public profile." url="gitpay.me/#/users/alexandremagno" %}

## Request payment for a pull request

If the work is a GitHub pull request, import it instead of filling in the form, and post the link as a comment on the pull request. See [Import a merged pull request](/docs/en/delivering-work/).

## Good practice

- Send links privately. A public link can be paid by anyone.
- Agree on price, scope and refund policy in writing before you send the link.
- Keep proof of delivery until the payment can no longer be disputed.
- Use **Deactivate after payment** for one-off jobs, so a link can't be paid twice by mistake.

## Next steps

{% include related.html pages="checkout,payments,disputes-and-refunds" %}
