---
layout: doc
lang: en
title: Find bounties
subtitle: Browse funded issues, projects and organizations, and pick work that fits your skills.
description: How to find funded issues on Gitpay with Explore, filter by status, labels and languages, and read an issue page before you start.
tags: contributor, explore, bounties, issues
---

## Explore

**Explore issues** lists every public issue on Gitpay. Tabs switch between issues, projects and organizations.

{% include screenshot.html src="/assets/img/docs/explore.webp" alt="Explore issues with filters for visibility, status, labels and languages." caption="Explore, with filters for status, labels and languages." url="gitpay.me/#/profile/explore" %}

Filter by:

- **Status**, to see only **Funded** issues, with money already held;
- **Labels**, such as `good first issue` or `help wanted`;
- **Languages**, to match the languages you work in.

## Read the issue page

Before you start, the issue page tells you what you need to know.

{% include screenshot.html src="/assets/img/docs/issue-funded.webp" alt="An issue page showing state Funded, visibility Public, a deadline in 22 days, a $350 bounty paid in advance, 3 sponsors, and steps to solve the issue." caption="A funded issue. The money is held by Gitpay, so it will be paid." url="gitpay.me/#/task/1234" %}

- **State:** look for **Funded**. **Created** means there's no bounty yet.
- **Bounty:** the total and a breakdown per sponsor. The money is held by Gitpay until a solution is merged.
- **Deadline:** the date the owner needs a solution by, with the days left.
- **Pull requests:** check the GitHub issue for pull requests that are already open, so you don't duplicate someone's work.
- **Solve this issue:** the three steps: open a pull request, send it here, get paid.

| State | Meaning for you |
|---|---|
| **Created** | No bounty. You can still solve it, then [import your merged pull request](/docs/en/delivering-work/) as a payment request. |
| **Funded** | Money is held for whoever solves it. |
| **Claimed** | A solution was accepted. |
| **Completed** | The bounty was paid. |
| **Closed** | No longer available. |

## Weekly emails

Gitpay sends a weekly email with new bounties, so you don't have to check every day. You can turn notifications off in your preferences.

## Next steps

{% include related.html pages="contributor,pull-requests,working-with-ai" %}
