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
4. **Coordinate** contributors through applications and offers. → [Review applications and offers](/docs/en/validating-work/)
5. **Review and merge** the pull request on GitHub.
6. The contributor **sends the solution** and is paid automatically. → [How bounties are paid out](/docs/en/releasing-bounties/)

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
