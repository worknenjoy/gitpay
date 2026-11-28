---
layout: doc
lang: en
title: Review applications and offers
subtitle: Coordinate who works on what. You don't have to assign anyone, but it avoids duplicate work.
description: How maintainers handle applications, assignments and offers on Gitpay, and why merging the pull request is the approval for payment.
tags: maintainer, applications, offers, review
---

A bounty is paid to the author of the merged pull request that solves the issue, whoever they are. Applications and assignments are how you coordinate, so two people don't spend a week on the same fix.

## Applications

When a contributor applies to work on an issue, you see them in the issue's list of interested people, with their message and suggested delivery date. You can:

- **assign** the issue to them;
- **suggest another date** if theirs doesn't work;
- **send a message** to ask questions first.

The assigned contributor sees the issue in **My issues → Issues I'm working on**. To take an assignment back, remove the assignee from the issue.

## Offers

An offer is a contributor proposing a bounty value and a deadline, often on an issue with no bounty yet, or when they think the work is bigger than the current bounty. Offers are listed under **Offers** on the issue.

{% include screenshot.html src="/assets/img/docs/offers-list.webp" alt="An offer in the list, with the contributor, the value, the status, and Reject and Accept buttons." caption="An offer, with Reject and Accept." %}

If you **accept** an offer, Gitpay creates an order for that amount, with the plan's fee added, for you to pay. The contributor is paid when their solution is merged, like any bounty. If you **reject** it, the contributor is told.

## Messages

Contributors can message the person who imported the issue from the issue page. Messages are sent by email, and the sender's address stays hidden.

{% include screenshot.html src="/assets/img/docs/message-importer.webp" alt="The message dialog with topics: question about the issue, ask to add a bounty, working on it, payment or payout, other." caption="Contributors can reach the importer without seeing their email." narrow="true" %}

Keep technical discussion on the GitHub issue, where other maintainers can see it.

## Reviewing the work

Code review happens on GitHub. Gitpay doesn't ask you to approve the payment: when you merge the pull request and the issue is closed, the contributor sends the solution and is paid automatically.

<div class="callout warning" markdown="1">

**Merging is the approval.** Before merging a pull request on a funded issue, make sure it really solves the issue. Once it's merged and the issue is closed, the author can claim the bounty.

</div>

## Solutions without a bounty

If an issue has no bounty, a contributor can still send a solution and ask you for payment. You receive the request with the solution, and can fund the issue to pay them.

## Next steps

{% include related.html pages="releasing-bounties,offers,sponsor" %}
