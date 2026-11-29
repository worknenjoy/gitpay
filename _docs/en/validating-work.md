---
layout: doc
lang: en
title: Review and merge work
subtitle: Code review happens on GitHub. Gitpay pays when you merge, so here's what to check before you do.
description: How maintainers review pull requests on funded Gitpay issues, track the solutions sent, talk to contributors, and why merging the pull request is the approval for payment.
tags: maintainer, review, pull-requests, solutions
---

A bounty is paid to the author of the merged pull request that solves the issue, whoever they are. You don't approve payments on Gitpay. You review and merge on GitHub, as you already do.

## See who's working on it

Contributors work on GitHub, so their pull requests show up on the GitHub issue as usual. Contributors who want to coordinate first can message you from the issue page.

## Messages

Contributors can message the person who imported the issue. Messages arrive by email, and the sender's address stays hidden until you reply.

{% include screenshot.html src="/assets/img/docs/message-importer.webp" alt="The message dialog with the importer's name, a message box, and a note that it's sent by email and the sender's address stays hidden." caption="Contributors can reach the importer without seeing their email." narrow="true" %}

Keep technical discussion on the GitHub issue, where other maintainers can see it.

## Before you merge

<div class="callout warning" markdown="1">

**Merging is the approval.** Once a pull request on a funded issue is merged and the issue is closed, its author can claim the bounty. There's no second step on Gitpay.

</div>

Check that:

- the pull request really solves the issue, against the acceptance criteria you wrote;
- tests pass, and the change works when you run it;
- it was opened from the contributor's own GitHub account, not a bot (bot-authored pull requests can't claim a bounty);
- the description references the issue, for example `Fixes #123`, so the issue closes on merge.

AI-written pull requests get the same review as any other. See [Working with AI](/docs/en/working-with-ai/).

## Solutions without a bounty

If an issue has no bounty, a contributor can still send a solution and ask you for payment. You receive the request with the solution, and can fund the issue to pay them.

## Next steps

{% include related.html pages="releasing-bounties,working-with-ai,sponsor" %}
