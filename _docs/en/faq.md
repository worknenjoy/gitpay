---
layout: doc
lang: en
title: Frequently asked questions
subtitle: Quick answers about accounts, fees, payments and payouts.
description: Answers to common questions about Gitpay accounts, fees, payment requests, bounties, payouts and supported countries.
tags: faq, help, fees, payouts, accounts
redirect_from:
  - /docs/en/drafts/
---

## Accounts

### How do I sign up?

With an email and password, or with GitHub or Bitbucket, at [gitpay.me](https://gitpay.me). If you'll work on bounties, sign up with GitHub: bounties are only paid to accounts connected to GitHub.

### What are roles?

Provider, Contributor, Funding (sponsor) and Maintainer. They change what your dashboard shows; they don't restrict what you can do. See [Choose your path](/docs/en/choose-your-path/).

### Is Gitpay available in Portuguese?

Yes. The app and these docs are in English and Portuguese. Switch language from the menu.

### How do I stop email notifications?

In **Preferences**, clear **I want to receive relevant notifications from Gitpay** and save.

### Can I close my account?

Yes, from your account settings.

## Fees

### How much does Gitpay charge?

| | Fee |
|---|---|
| Payment requests | 5% of the amount charged, plus the processing fee (older links: 8% after the processing fee) |
| Open source bounties | 8% added for the sponsor; none from $5,000. The contributor receives 92%. |
| Private issue bounties | 18% added for the sponsor |
| Payouts | No Gitpay fee. Whop may charge a withdrawal fee. |

Details: [Fees and pricing](/docs/en/fees/).

### Why did the processing fee change between two payments?

The processor's fee depends on how the customer paid and where they are, for example a domestic or an international card. Each payment's breakdown shows the exact fee.

## Payment requests

### Does my customer need a Gitpay account?

No. They open the link and pay. See [What your customer sees](/docs/en/checkout/).

### Which currency can I charge in?

Payment requests are priced in USD. You're paid out in the currency of the country you chose when setting up payouts.

### Can I change the amount of a payment request?

No. Create a new one and deactivate the old one. You can edit the title, description and settings.

### Why can't I create a payment request?

Your payout account isn't active yet. Finish verification and add a payout method on Whop. See [Set up payouts](/docs/en/whop-payout-setup/).

## Bounties

### Do I pay if nobody solves the issue?

No. A bounty paid in advance can be refunded or moved to another issue, and a pledge to pay later is never charged.

### Who decides that the work is done?

The maintainer, by merging the pull request. Gitpay then checks the merge on GitHub and pays the contributor. See [How bounties are paid out](/docs/en/releasing-bounties/).

## Payouts

### Why is my balance pending?

Card payments take 1–4 days to settle. Only the **available** balance can be withdrawn.

### Which countries are supported?

More than 100. See [Countries and currencies](/docs/en/countries/).

## Still stuck?

See [Get help](/docs/en/support/), or email [contact@gitpay.me](mailto:contact@gitpay.me).

## More questions

{% include related.html pages="faq-contributor,faq-maintainer,support" %}
