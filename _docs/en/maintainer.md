---
layout: doc
lang: en
title: The maintainer workflow
subtitle: Get issues in your project solved by outside contributors, funded by you or by sponsors.
description: How maintainers use Gitpay, from importing issues and funding them to coordinating contributors and merging the work that gets paid.
tags: maintainer, workflow, bounties, open-source
---

You don't install anything on your repository. You import the issues you want help with, put money on them (or let sponsors do it), and keep reviewing and merging on GitHub as you always do.

## The workflow

1. **Import** the issues you want help with. → [Import issues and projects](/docs/en/getting-started-maintainer/)
2. **Fund** them, or invite sponsors to. → [Fund an issue](/docs/en/sponsor/)
3. **Share** them. **Post on GitHub** adds a comment to the GitHub issue that links to the Gitpay page, so people browsing your repository see the bounty.
4. **Coordinate** with contributors through messages, and follow the solutions sent. → [Review and merge work](/docs/en/validating-work/)
5. **Review and merge** the pull request on GitHub.
6. The contributor **sends the solution** and is paid automatically. → [How bounties are paid out](/docs/en/releasing-bounties/)

## Why developers still matter

AI coding tools can draft a patch in minutes. They can't own the result. For an issue you care about, you still need someone who:

- understands your codebase and your users, and picks the right fix, not just a fix;
- tests it against real use, beyond what the tests cover;
- answers your review comments and iterates until it's ready;
- is accountable for the change after it's merged.

That's what a bounty pays for. Developers on Gitpay use whatever tools make them faster, AI included, and are paid only when their work is merged. You pay for outcomes, not hours or attempts.

Every contributor on Gitpay has a public profile with the issues they've solved and their merged work, their skills, and whether they're open to new work, so you can see a developer's track record before you merge.

{% include screenshot.html src="/assets/img/docs/profile-contributor.webp" alt="A contributor's public profile with their country, member since date, issues solved, open for job opportunities badge, and their services and bounties tabs." caption="A contributor's public profile shows their track record on Gitpay." url="gitpay.me/#/users/alexandremagno" %}

Read [Working with AI](/docs/en/working-with-ai/) for how to review AI-written pull requests.

## Write issues that get solved

Contributors decide from the issue alone whether to take it on. Before funding one:

- describe the expected behavior and how you'll test it;
- link the relevant code or files;
- say what's out of scope;
- point to your contribution guide and code style;
- set a deadline if timing matters.

A clear definition of done means fewer pull requests you have to turn down, and a bounty that's paid in advance attracts more contributors than a pledge.

## Set a deadline

From the issue, set the date you need a solution by: in a week, 15 days, 20 days, a month, or a specific date. It's shown on the issue page with the days left.

{% include screenshot.html src="/assets/img/docs/deadline.webp" alt="The Set task deadline drawer with presets for one week, fifteen days, twenty days and one month, and a date field." caption="Setting a deadline." url="gitpay.me/#/task/1234" narrow="true" %}

## Your dashboard

With the **Maintainer** role, your dashboard shows what you've paid contributors, your open issues with who's working on them, closed issues, and your projects.

{% include screenshot.html src="/assets/img/docs/dash-maintainer.webp" alt="The maintainer dashboard with paid to contributors, wallet balance, open bounties, projects, and a list of open issues." caption="The maintainer dashboard." url="gitpay.me/#/profile" %}

<div class="callout tip" markdown="1">

**Merging is the approval.** When a pull request on a funded issue is merged and the issue is closed, the contributor can claim the bounty. Review it as carefully as any other pull request.

</div>

## Next steps

{% include related.html pages="getting-started-maintainer,validating-work,faq-maintainer" %}
