---
layout: doc
lang: en
title: What is Gitpay?
subtitle: A payment platform for work delivered through Git. Fund issues and pay contributors when their work is merged, or send a payment link for work you delivered.
description: Gitpay is an open source payment platform for work. Learn the two ways money moves on Gitpay, bounties and payment requests, who uses each, and what they cost.
tags: getting-started, payments, payment-requests, bounties
redirect_from:
  - /docs/en/collections/
---

Gitpay connects payments to the work being done. It has two products, and you can use either or both from the same account.

<div class="card-grid two">
<div class="link-card product-card"><span class="card-icon">{% include icon.html name='code' %}</span><strong>Bounties</strong><span>Money on a GitHub issue, paid to whoever's pull request solves it when it's merged. Two sides:</span><div class="role-row"><a href="/docs/en/getting-started-sponsor/"><b>Sponsors fund</b><span>Companies, maintainers, anyone who wants the issue solved</span></a><a href="/docs/en/getting-started-contributor/"><b>Contributors get paid</b><span>Developers who solve the issue with a merged pull request</span></a></div></div>
<div class="link-card product-card"><span class="card-icon">{% include icon.html name='receipt' %}</span><strong>Payment requests</strong><span>A payment link for work you already delivered. Two sides:</span><div class="role-row"><a href="/docs/en/getting-started-service-provider/"><b>Providers send a link</b><span>Freelancers and anyone selling a digital service</span></a><a href="/docs/en/checkout/"><b>Customers pay</b><span>By card, with no Gitpay account needed</span></a></div></div>
</div>

## Bounties

A bounty is money attached to an issue. A company, a maintainer or anyone who wants the issue solved (a **sponsor**) funds it. Contributors see the bounty on Gitpay, solve the issue, and open a pull request on GitHub as they normally would.

When the pull request is merged and the issue closes, the contributor sends the pull request to Gitpay as a **solution**. Gitpay checks it on GitHub and pays the contributor automatically. Nobody has to approve the payment by hand: **merging is the approval**.

{% include diagram.html name="bounty-flow" caption="A bounty from funding to payout." %}

Every bounty has two sides:

| | Sponsors | Contributors |
|---|---|---|
| **Who** | Companies, maintainers, anyone who wants an issue solved | Developers who solve issues |
| **What they do** | Import an issue and fund it, now or as a pledge to pay later | Find a funded issue, open a pull request, send it as a solution |
| **Money** | Pay the bounty plus the plan's fee | Receive 92% of the bounty when the pull request is merged |
| **Start here** | [Get started as a sponsor](/docs/en/getting-started-sponsor/) | [Get started as a contributor](/docs/en/getting-started-contributor/) |

Sponsors can pay now, so Gitpay holds the money until a solution is merged, or pledge to pay later, so nothing is charged until a solution is accepted.

## Payment requests

A payment request is a link with a title, a description and a price, either fixed or chosen by the customer. You send it however you already talk to your customer: email, chat, a DM. They pay on a secure checkout, and the money goes to your payout account, minus fees.

You don't need a website, a store or a GitHub repository. Payment requests work for any digital service: development, design, illustration, consulting, writing, video, coaching. If the work is a merged pull request, you can [import it](/docs/en/delivering-work/) and Gitpay posts the payment link on the pull request for you.

Read [Create a payment request](/docs/en/service-provider/).

## Side by side

| | Bounties | Payment requests |
|---|---|---|
| **What it is** | Money attached to a GitHub issue | A payment link you send to a customer |
| **Who gets paid** | The author of the merged pull request that solves the issue | The person who created the link |
| **When** | When the solution is merged and the issue is closed | When the customer pays |
| **Fee** | 8% added for the sponsor (none from $5,000; 18% on private issues), and the contributor receives 92% | 5% of each payment, plus the processing fee |
| **Start here** | [As a sponsor](/docs/en/getting-started-sponsor/) or [as a contributor](/docs/en/getting-started-contributor/) | [As a service provider](/docs/en/getting-started-service-provider/) |

Full details on fees are in [Fees and pricing](/docs/en/fees/).

## Who Gitpay is for

- **Companies and maintainers** who want issues solved by outside contributors and only pay for merged work.
- **Developers** who want to earn by solving real issues in open source projects.
- **Freelancers and service providers** who want a simple way to get paid for work they delivered.

Your account can have several roles at once. They change what your dashboard shows; they don't limit what you can do. See [Choose your path](/docs/en/choose-your-path/).

## How money moves

Gitpay uses [Whop](https://whop.com) for checkout, identity verification and payouts. You connect a Whop payout account once, and every payment you receive, from bounties or payment requests, lands in that balance. From there you withdraw to a bank account, a debit card or a USDC wallet, in more than 100 countries.

<div class="callout note" markdown="1">

**Open source.** Gitpay itself is open source under the MIT license. The code is at [github.com/worknenjoy/gitpay](https://github.com/worknenjoy/gitpay), and the [Developers](/docs/en/architecture/) section explains how it's built.

</div>

## Next steps

{% include related.html pages="how-it-works,choose-your-path,fees" %}
