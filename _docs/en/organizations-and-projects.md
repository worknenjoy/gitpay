---
layout: doc
lang: en
title: Organizations and projects
subtitle: Every imported issue belongs to a project, and every project to an organization, each with its own public page.
description: How organizations and projects work on Gitpay, how they're created when you import an issue, and how contributors browse them.
tags: organizations, projects, maintainer, explore
---

Gitpay mirrors the structure of your Git host. A GitHub repository is a **project**, and its owner, a user or an organization, is an **organization** on Gitpay.

## How they're created

You don't create them by hand. When you import the first issue from a repository, Gitpay creates:

- the **organization**, named after the repository owner;
- the **project**, named after the repository, with its programming languages.

Later issues from the same repository are added to the same project.

## Public pages

Each organization and project has a public page that lists its issues on Gitpay, with their bounties and states. Share it with your community: it's the list of everything people can get paid to work on.

## Browse them

**Explore** has tabs for issues, projects and organizations. Projects can be filtered by programming language, so contributors find work in the languages they know.

{% include screenshot.html src="/assets/img/docs/explore.webp" alt="The Explore issues page with filters for issue visibility, status, labels and languages, and a table of issues." caption="Explore issues, with filters." url="gitpay.me/#/profile/explore" %}

## Your projects

With the **Maintainer** role, your dashboard lists your projects and organizations, and **My issues** shows the issues you imported from them.

## Next steps

{% include related.html pages="getting-started-maintainer,explore,maintainer" %}
