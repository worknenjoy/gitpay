---
layout: doc
lang: en
title: Design system
subtitle: The colors, type and components that make Gitpay look like Gitpay, and where to find them in Storybook.
description: Gitpay's design system, the color palette, typography, the atomic design library and its Storybook, and how to add components.
tags: developers, design-system, storybook, ui
---

Every screen in the Gitpay app is built from one component library, documented in Storybook. These docs use the same colors and type.

<div class="card-grid two">
<a class="link-card" href="/storybook/"><span class="card-icon">{% include icon.html name='components' %}</span><strong>Open Storybook</strong><span>Every component and page, with live examples and controls.</span><span class="card-more">Browse components →</span></a>
<a class="link-card" href="https://github.com/worknenjoy/gitpay/tree/master/frontend/src/components/design-library"><span class="card-icon">{% include icon.html name='github' %}</span><strong>Source on GitHub</strong><span>The design library in <code>frontend/src/components/design-library</code>.</span><span class="card-more">View the code →</span></a>
</div>

## Colors

<div class="swatches">
<div class="swatch"><i style="background:#2c5c46"></i><div><b>Gitpay green</b><code>#2c5c46</code></div></div>
<div class="swatch"><i style="background:#16bfb4"></i><div><b>Teal</b><code>#16bfb4</code></div></div>
<div class="swatch"><i style="background:#d0722a"></i><div><b>Orange</b><code>#d0722a</code></div></div>
<div class="swatch"><i style="background:#353a42"></i><div><b>Ink</b><code>#353a42</code></div></div>
<div class="swatch"><i style="background:#e2e5ea"></i><div><b>Line</b><code>#e2e5ea</code></div></div>
<div class="swatch"><i style="background:#f1f0ea"></i><div><b>Cream</b><code>#f1f0ea</code></div></div>
</div>

- **Green** is for primary actions: Add bounty, Create, Send solution.
- **Teal** is the wordmark color, used for brand moments.
- **Orange** is the accent: money in motion, account actions, highlights.
- **Ink** is for text, and the dark top bar uses near-black.

The palette is defined in `frontend/src/styleguide/styles/palette.js` and applied through the MUI theme.

## Typography

Roboto and Inter, with headings in medium weight and body text at 14px in the app. These docs use Inter at a larger size for reading.

## Atomic structure

The library follows atomic design:

| Level | What it holds | Examples |
|---|---|---|
| **Atoms** | The smallest pieces | Buttons, badges, status chips, inputs, icons |
| **Molecules** | Small groups of atoms | Cards, drawers, dialogs, tables, headers |
| **Organisms** | Whole sections | Forms, the checkout, layouts, the top bar |
| **Templates** | Page skeletons | Public and private base layouts |
| **Pages** | Full screens with mock data | The issue page, dashboards, payout settings |

Feature code in `frontend/src/components/areas/` connects these components to Redux and the API.

## Add a component

1. Put it at the right level in `design-library/`.
2. Write a story next to it, with the states that matter: default, loading, empty, error.
3. Keep data out of it: take props, and let `areas/` fetch and connect.
4. Use React Intl for every string.

## Screenshots in these docs

The app screenshots in these docs are taken from the page stories in Storybook, which use mock data. They show exactly what the app shows, without anyone's real account.

## Next steps

{% include related.html pages="contributing,architecture,testing" %}
