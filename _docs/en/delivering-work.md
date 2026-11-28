---
layout: doc
lang: en
title: Import a merged pull request
subtitle: Turn a pull request you authored into a payment request, and post the payment link on the pull request.
description: How to import a merged GitHub pull request into Gitpay as a payment request, choose a fixed or custom amount, and post the payment link as a comment.
tags: contributor, pull-requests, payment-requests, github
---

You contributed to a project and want to ask for payment, or let people support the work. Import the pull request into Gitpay: it becomes a payment request linked to that pull request, and Gitpay can post the payment link as a comment on it, written as you.

This works for any merged pull request you authored on GitHub, whether or not the issue has a bounty. If it does have one, [send a solution](/docs/en/pull-requests/) instead.

## Requirements

- Your Gitpay account is connected to GitHub.
- You opened the pull request with that GitHub account.
- The pull request is **merged**. Open pull requests, and ones closed without merging, can't be imported.
- Your payout account is active. See [Set up payouts](/docs/en/whop-payout-setup/).

## Import a pull request

1. Select **Import → Import pull request** in the top bar.
2. Paste the pull request URL, or pick it from your pull requests.
3. Choose the amount:
   - **Fixed amount:** you set the price, and the payer pays that amount.
   - **Custom amount:** the payer chooses how much to pay.
4. Select **Continue** to review the payment request and the comment.
5. Select **Create and post** to create the link and post the comment, or **Create** to only create the link.

{% include screenshot.html src="/assets/img/docs/import-pr-form.webp" alt="The Import pull request dialog with the pull request URL, the merged pull request found, fixed or custom amount, and a price of $240." caption="Choose a fixed or a custom amount." narrow="true" %}

{% include screenshot.html src="/assets/img/docs/import-pr-review.webp" alt="The review step showing the amount and a preview of the comment that will be posted on the pull request." caption="Review the comment before anything is posted." narrow="true" %}

The payment request appears in **Payment requests → Payment links** like any other, linked to the pull request. Fees and payouts are the same as any payment request.

## The comment on the pull request

The comment is posted from **your own GitHub account**, not a bot. It says payment is optional and includes the price, or that any amount is welcome for custom amounts, and a **Pay here** link.

To post it, Gitpay needs permission to comment as you on public repositories. If you haven't granted it yet, Gitpay sends you to GitHub to approve it first. If you chose **Create** only, you can post the comment later from the same dialog with **Post in pull request**.

## Errors

| Message | What to do |
|---|---|
| Connect your GitHub account before importing a pull request | Sign in with GitHub, or connect GitHub to your account. |
| This pull request wasn't opened by your connected GitHub account | You can only import your own pull requests. |
| Only merged pull requests can be imported | Wait until it's merged. |
| We couldn't find that pull request | Check the URL. It looks like `https://github.com/owner/repo/pull/123`. |

## Next steps

{% include related.html pages="service-provider,checkout,payments" %}
