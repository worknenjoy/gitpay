---
layout: doc
lang: en
title: Maintainer questions
subtitle: Answers for people who import issues and review the work.
description: Answers to common questions from maintainers using Gitpay, about installing, approving payments, fees, refunds and attracting contributors.
tags: faq, maintainer, bounties
---

### Do I have to install anything on my repository?

No. You import issues by URL. Gitpay reads public issues and pull requests through the GitHub API. For private repositories, you authorize Gitpay to read them.

### Do I approve payments?

Not on Gitpay. Merging the pull request and closing the issue is the approval: the contributor then sends the solution and is paid automatically. Review pull requests carefully before merging. See [How bounties are paid out](/docs/en/releasing-bounties/).

### Someone else imported an issue from my project. Is that allowed?

Yes. Anyone can import a public issue and fund it. It still only pays out when a pull request that solves it is merged.

### Can I fund issues in my own project?

Yes. You're then both maintainer and sponsor. See [Fund an issue](/docs/en/sponsor/).

### What does Gitpay charge?

8% on top of the bounty for open source issues, nothing for bounties of $5,000 or more, and 18% for private issues. The contributor receives 92% of the bounty. See [Fees and pricing](/docs/en/fees/).

### What if nobody solves the issue?

Email [contact@gitpay.me](mailto:contact@gitpay.me) for a refund, or move the bounty to another issue with **Transfer bounty** in **Payments**. Pledges to pay later are never charged if there's no solution.

### Can I pay a contributor who worked without a bounty?

Yes. Fund the issue, or ask them to send you a payment request for the work.

### Will Gitpay comment on my GitHub issues?

Yes, when an issue is imported and when a bounty is added, with a link to the Gitpay page. See [GitHub integration](/docs/en/github-integration/).

### Do AI coding tools make bounties unnecessary?

No. AI makes a first draft cheap, but someone still has to pick the right fix, test it, iterate on review and own it after the merge. A bounty pays a developer for that outcome, whatever tools they use. See [The maintainer workflow](/docs/en/maintainer/#why-developers-still-matter).

### How do I attract contributors?

Write a clear issue, fund it in advance rather than only pledging, set a deadline, and use **Post on GitHub** so people browsing your repository see the bounty.
