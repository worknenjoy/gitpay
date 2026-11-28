---
layout: doc
lang: en
title: Contributor questions
subtitle: Answers for developers who solve funded issues.
description: Answers to common questions from Gitpay contributors about assignments, getting paid, failing checks, unfunded issues and withdrawals.
tags: faq, contributor, bounties
---

### Do I need to be assigned to get paid?

No. The bounty is paid to the author of the merged pull request that solves the issue. Messaging the owner before you start helps you avoid duplicate work, but it isn't required. See [Work on a funded issue](/docs/en/contributor/).

### Two of us solved the same issue. Who gets paid?

The author of the pull request that was merged. Only one pull request closes the issue, so check **Solutions** on the issue page before you start, and tell the owner you're working on it.

### Why don't I get the full bounty?

Gitpay keeps 8% when the bounty is paid out, so you receive 92%. A $100 bounty pays you $92.

### My pull request was merged but a check fails. Why?

The usual causes:

- it was merged into a fork, not the original repository;
- the description doesn't reference the issue (add `Fixes #123`);
- the issue is still open on GitHub;
- you're signed in to Gitpay with a different GitHub account, or with email instead of GitHub.

See [Submit a solution](/docs/en/pull-requests/).

### When can I withdraw the money?

Once the bounty is in your Whop balance and available. Then go to **My payouts → Request payout**. See [Payouts](/docs/en/payouts/).

### The issue has no bounty. Can I still get paid?

Yes:

- send your solution and **request payment from the maintainer**; or
- [import your merged pull request](/docs/en/delivering-work/) as a payment request.

### What does "To pay later" mean?

The sponsor pledged that amount but hasn't paid it yet. They're asked to pay when a solution is accepted. **Paid in advance** money is already held by Gitpay.

### I forgot to submit my solution.

Submit it now. Gitpay reminds pull request authors on the 26th of each month, and after two reminders the bounty is refunded to the sponsors.

### Can I use AI to solve an issue?

Yes, as long as you review the code, test it, and open the pull request from your own GitHub account. Pull requests opened by a bot account can't claim a bounty. Follow the project's rules if it restricts AI contributions. See [Working with AI](/docs/en/working-with-ai/).

### Do I need a payout account before I start?

Not to start, but set it up before your pull request is merged, so the bounty can be transferred right away. See [Set up payouts](/docs/en/whop-payout-setup/).
