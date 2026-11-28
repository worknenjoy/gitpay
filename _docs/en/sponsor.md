---
layout: doc
lang: en
title: Fund an issue
subtitle: Add a bounty to an issue, choose when and how to pay, and see what contributors see.
description: How to add a bounty to an issue on Gitpay, pay now or pledge to pay later, choose a plan, set a deadline and invite contributors and sponsors.
tags: sponsor, bounties, funding, fees
---

## Add a bounty

1. Open the issue on Gitpay and select **Add bounty**, or **Add to bounty** if it already has one.
2. Pick an amount or type one, in USD.
3. Choose when to pay:
   - **Paid in advance:** charged now. Gitpay holds the money and releases it when a solution is merged.
   - **Pay later:** nothing is charged now. You pay when a solution is accepted.
4. If you pay now, choose **Credit card**, **Invoice** or **Wallet**. See [Payment methods](/docs/en/funding-issues/).
5. Check the total with fee, and confirm.

{% include screenshot.html src="/assets/img/docs/add-bounty-pay-later.webp" alt="The Add a bounty drawer with Pay later selected: nothing is charged now, and the sponsor pays when a solution is accepted." caption="Pledging to pay later." url="gitpay.me/#/task/1234" narrow="true" %}

## Plans and fees

| Plan | For | Fee added |
|---|---|---|
| **Open source** | Public projects | 8% |
| **Open source**, $5,000 or more | Public projects | None |
| **Private** | Private repositories | 18% |

A $100 open source bounty costs you $108. The contributor who solves the issue receives 92% of the bounty. See [Fees and pricing](/docs/en/fees/).

## What contributors see

The issue page shows the total bounty, with a breakdown per sponsor:

| Status | What it means |
|---|---|
| **Paid in advance** | Charged and held by Gitpay. |
| **Invoice pending** | Invoice sent, not paid yet. Switches to paid when the payment arrives. |
| **To pay later** | Pledged. The sponsor pays when a solution is accepted. |

{% include screenshot.html src="/assets/img/docs/bounty-breakdown.webp" alt="The bounty breakdown: paid in advance, to pay later, number of sponsors, and each sponsor's payment and status." caption="The bounty breakdown, opened from View breakdown." narrow="true" %}

You can fund anonymously; you then appear as **Anonymous**. Money paid in advance tells contributors the work will be paid for sure, so it attracts them more reliably than a pledge.

## Several sponsors on one issue

Anyone can add to an existing bounty. The amounts add up, and the contributor receives 92% of the total that was paid.

## Set a deadline

The issue owner can set the date a solution is needed by. See [The maintainer workflow](/docs/en/maintainer/#set-a-deadline).

## Invite people

From the issue, use:

- **Invite sponsor** to ask someone to add to the bounty;
- **Invite contributor** to ask a developer to work on it;
- **Post on GitHub** to comment on the GitHub issue with a link to the Gitpay page.

## Pay for work outside an issue

To pay a specific person for work they already delivered, they can send you a payment request instead. See [Create a payment request](/docs/en/service-provider/).

## Next steps

{% include related.html pages="funding-issues,wallets,releasing-bounties" %}
