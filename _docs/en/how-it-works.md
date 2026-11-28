---
layout: doc
lang: en
title: How Gitpay works
subtitle: What happens to the money, step by step, for a bounty and for a payment request.
description: A step-by-step explanation of how bounties and payment requests work on Gitpay, where the money is held, what Gitpay checks, and when people get paid.
tags: getting-started, bounties, payment-requests, how-it-works
---

Gitpay has two ways to move money. Both end the same way: the money lands in the payout balance of the person who did the work, and they withdraw it to their bank.

## A bounty, step by step

{% include diagram.html name="bounty-flow" caption="Eight steps from a funded issue to money in the contributor's bank." %}

1. **A sponsor funds an issue.** Anyone can import a public GitHub issue into Gitpay and add a bounty to it. The sponsor pays by card, by invoice or from a prepaid wallet, or pledges to pay later.
2. **Gitpay holds the bounty.** Money paid in advance stays with Gitpay. The issue shows as **Funded**, so contributors know the money is there.
3. **A contributor opens a pull request.** They work on GitHub as usual and reference the issue in the description, for example `Fixes #123`.
4. **The maintainer merges it.** Code review happens on GitHub, not on Gitpay. When the pull request is merged, GitHub closes the issue.
5. **The contributor sends the solution.** On the issue page they select **Send solution** and paste the pull request URL, or pick it from their pull requests.
6. **Gitpay checks GitHub.** It confirms the contributor is signed in with the GitHub account that authored the pull request, that it was merged into the issue's repository, that it references the issue, and that the issue is closed.
7. **The bounty is transferred.** If every check passes, 92% of the paid bounty goes to the contributor's payout balance automatically, and the issue becomes **Claimed**, then **Completed**.
8. **The contributor withdraws.** They request a payout to their bank, debit card or USDC wallet.

<div class="callout tip" markdown="1">

**Merging is the approval.** There is no "release payment" button. Once a pull request that solves the issue is merged and passes the checks, the contributor is paid. Maintainers should review a pull request before merging it, the same way they would without a bounty.

</div>

Read more in [How bounties are paid out](/docs/en/releasing-bounties/).

### What if nobody solves the issue?

A bounty paid in advance can be refunded, or moved to another issue. A pledge to pay later is never charged. If a pull request is merged but its author never sends the solution, Gitpay reminds them on the 26th of each month. After two reminders, the bounty is refunded to the sponsors. See [Refunds and disputes](/docs/en/disputes-and-refunds/).

## A payment request, step by step

{% include diagram.html name="payment-request-flow" caption="Six steps from a payment link to money in your bank." %}

1. **You create a payment link** with a title, a description and a price, or let the customer choose the amount.
2. **You send it** to your customer in an email, a chat message or a DM.
3. **Your customer pays** on a secure checkout. They don't need a Gitpay account.
4. **Fees come off the same charge.** The payment is charged on your own Whop account, and Gitpay's 5% platform fee is split off in the same charge. Whop deducts its processing fee.
5. **The rest lands in your balance.** Card payments are usually pending for 1–4 days before you can withdraw them.
6. **You request a payout** whenever you want, or set up automatic withdrawals.

Read [Create a payment request](/docs/en/service-provider/).

## Where the money is at each moment

| Moment | Bounty | Payment request |
|---|---|---|
| Before anyone pays | Nothing is charged | Nothing is charged |
| After the payer pays | Held by Gitpay | In the seller's Whop balance (pending, then available) |
| After the work is accepted | Transferred to the contributor's Whop balance | Already in the seller's balance |
| After a payout | In the recipient's bank, card or wallet | In the seller's bank, card or wallet |

## Who checks what

Gitpay is a payment layer. It doesn't review code or judge whether work was delivered as agreed.

- **For bounties**, GitHub is the source of truth. The maintainer decides what gets merged, and Gitpay pays when the merge and the checks say so.
- **For payment requests**, the agreement is between you and your customer. Gitpay processes the payment. Agree on the price, the deliverable and your refund policy in writing before you send the link.

## Next steps

{% include related.html pages="getting-started-sponsor,getting-started-contributor,getting-started-service-provider" %}
