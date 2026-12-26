# Documentation conventions

## Folders

Use numbered kebab-case folders so the reading order stays stable:

`00-overview`, `01-getting-started`, `02-architecture`, `03-pages`, `04-assets`, `05-seo`, `06-content`, `07-operations`, `08-reference`, `09-maintenance`.

## Files

- Hand-written notes: kebab-case markdown, for example `changing-prices.md`
- Generated page extracts: `docs/03-pages/catalog/<slug>.md`
- Generated asset lists: `docs/04-assets/catalog/<folder>.md`
- Generated inventories: `docs/_generated/*.md`
- Templates: `docs/_templates/*.md`

## What you may edit

Edit hand-written files when the explanation, process, or known issues change.

Do not edit files whose front matter contains `generated: true`. Change the site, then run the sync.

## New documentation folders

If a new concern appears, add the next numbered folder and a short note in [`docs/README.md`](../README.md). The sync recreates missing required folders and restores missing required files as stubs.
