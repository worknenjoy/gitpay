# Gitpay Documentation

This branch holds the source for [docs.gitpay.me](https://docs.gitpay.me), the documentation site
for [Gitpay](https://gitpay.me): guides for sponsors, maintainers, contributors and service
providers, the developer reference, the blog, the changelog and the Storybook build.

It's a static [Jekyll](https://jekyllrb.com/) site, built and served by GitHub Pages from this
`gh-pages` branch. Only plugins that GitHub Pages supports are used, and the theme is plain CSS and
JavaScript with no build step.

## Structure

```
_docs/
  en/                 English docs, one file per page
  br/                 Portuguese (Brazil) docs, same file names as en/
_posts/               Blog posts (English and Portuguese, set with lang:)
_data/
  navigation_docs.yml Sidebar, header tabs, breadcrumbs and previous/next links
  ui.yml              Interface strings in both languages
  home.yml            Text for the docs home pages
  changelog.yml       Changelog entries in both languages
  diagrams.yml        Text for every diagram, in both languages
_layouts/             default, doc, home, blog, post, changelog, page
_includes/
  diagrams/           SVG diagram templates, generated from specs.js (text from _data/diagrams.yml)
  diagram.html        {% include diagram.html name="bounty-flow" caption="…" %}
  screenshot.html     {% include screenshot.html src="/assets/img/docs/x.webp" alt="…" %}
  related.html        {% include related.html pages="fees,payouts" %}
  icon.html           Inline SVG icons
_scripts/diagrams/    Diagram generator: specs.js (layout) and build.js (renderer)
assets/css/docs.css   The theme
assets/js/docs.js     Search, table of contents, mobile menu, copy buttons, blog filters
assets/img/docs/      App screenshots (WebP)
en/, br/              Home, blog index, changelog, contact and 404 pages per language
storybook/            Storybook build, published by the main repository's CI
```

## Writing docs

- Every page exists in **both** `_docs/en/` and `_docs/br/`, with the same file name, so URLs stay
  `/docs/en/<slug>/` and `/docs/br/<slug>/`. The build check fails if one side is missing.
- Add new pages to `_data/navigation_docs.yml`, with the title in both languages.
- Keep `redirect_from` entries when you rename or move a page.
- Document only what's live in the product today.
- Every page shows **Edit this page** (top and bottom) and **Report a problem** links. When a page's text lives in a data file, set `edit_path` in its front matter so the edit link opens that file (the home pages use `_data/home.yml`, the changelog `_data/changelog.yml`).
- Callouts:

  ```html
  <div class="callout tip" markdown="1">

  **Tip.** Text with **markdown**.

  </div>
  ```

  Types: `note`, `tip`, `warning`, `danger`. Ordered lists render as numbered steps.

## Diagrams

Each diagram is one SVG template in `_includes/diagrams/<name>.svg`, filled in by Jekyll in the
page's language.

- **To change the words**, edit `_data/diagrams.yml`. It has an `en:` and a `br:` section with the
  same keys. Use `|` to break a label into lines, for example `title: Contributor claims|bounty`.
  No build step is needed: GitHub Pages picks it up on the next deploy.
- **To change the layout** (positions, sizes, colors, icons, arrows), edit
  `_scripts/diagrams/specs.js` and run `node _scripts/diagrams/build.js` to regenerate the
  templates. Every node, arrow label, group and free text in a spec needs matching keys in
  `_data/diagrams.yml`.
- Use a diagram in a page with `{% include diagram.html name="bounty-flow" caption="…" %}`.

## Screenshots

Screenshots come from the page stories in Storybook, which use mock data, so they never show a real
account. Capture at 1280×800 with a device scale factor of 2, crop to the relevant panel, and save
as WebP at most 1600px wide in `assets/img/docs/`.

## Running locally

Requires [Ruby](https://www.ruby-lang.org/) and [Bundler](https://bundler.io/).

```bash
bundle install
bundle exec jekyll serve
```

The site is served at `http://localhost:4000`. Restart after changing `_config.yml`.

## Checks

`.github/workflows/docs-build.yml` builds the site with the official GitHub Pages builder on every
pull request to `gh-pages`, checks that every doc has both languages, and checks internal links.

## Credits

Originally based on the [Docs Jekyll theme](https://jekyll.plus/) by Ivan Chromjak, since
redesigned for Gitpay.
