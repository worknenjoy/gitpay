---
layout: doc
lang: en
title: Import issues and projects
subtitle: Bring a GitHub or Bitbucket issue into Gitpay by pasting its URL.
description: How to import GitHub and Bitbucket issues into Gitpay, import from private repositories, choose visibility, and keep issues in sync.
tags: maintainer, import, issues, github, bitbucket
---

Anyone can import a public issue. Maintainers usually import the issues they want help with; sponsors import issues they want to fund.

## Import an issue

1. Select **Import → Import issue** in the top bar.
2. Paste the issue URL, for example `https://github.com/owner/repo/issues/123`.
3. Choose **Github** or **Bitbucket**, and select **Insert**.

{% include screenshot.html src="/assets/img/docs/import-issue.webp" alt="The import dialog with a URL field, private and not listed checkboxes, and Github and Bitbucket buttons." caption="Importing an issue." narrow="true" %}

Gitpay reads the title, description, state and labels from the provider and creates the issue page. It also creates the project and organization pages, and lists the repository's languages.

Each issue can be imported once. If someone already imported it, you'll see "This issue was imported already", and you can fund the existing page.

## Private repositories

Select **private** to import from a private GitHub repository. Gitpay asks you to authorize it to read your private repositories, then imports the issue. Private issues use the **Private** plan, with an 18% fee on bounties.

## Visibility

| Option | What it means |
|---|---|
| **Public** | Listed in Explore and search. |
| **Not listed** | Hidden from Explore and search. Anyone with the link can still open it. |

Choose **not listed** when you import, or change it later from the issue's visibility menu.

## Keep issues in sync

Gitpay reads the issue's state from GitHub: when an issue is closed on GitHub, it's closed on Gitpay too. Gitpay checks this state again before paying a bounty, so close issues on GitHub as you normally would. Using `Fixes #123` in the pull request closes the issue on merge.

## Comments on GitHub

When an issue from GitHub is imported, and again when a bounty is added, Gitpay comments on the GitHub issue with a link to the Gitpay page. See [GitHub integration](/docs/en/github-integration/) for every comment Gitpay can post.

## Find your issues

**My issues** has tabs for **My imported issues**, **Issues I'm working on**, **Sponsoring** and **Following**.

{% include screenshot.html src="/assets/img/docs/my-issues.webp" alt="The My Issues page with tabs for imported issues, issues I'm working on and following, and a table of issues." caption="My issues." url="gitpay.me/#/profile/tasks" %}

## Next steps

{% include related.html pages="sponsor,organizations-and-projects,validating-work" %}
