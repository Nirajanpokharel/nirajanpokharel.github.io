---
name: sync-project-docs
description: Synchronises the static website documentation under docs/. Use when pages, assets, SEO files, or project docs change, or when the user asks to update documentation.
---

# Sync project docs

## When to use

- Any HTML, CSS, JS, image, font, sitemap, robots, llms.txt, or CNAME change
- New or removed pages, folders, or assets
- Documentation edits
- User asks to refresh or check documentation

## Steps

1. If behaviour or process changed, update the relevant hand-written file in `docs/`.
2. Run `python scripts/sync-docs.py` from the repository root.
3. If the sync created a stub, replace it with real notes when you know the purpose of the new section.
4. Run `python scripts/sync-docs.py --check` and fix any reported staleness.
5. Do not edit `docs/_generated/`, `docs/03-pages/catalog/`, or `docs/04-assets/catalog/` by hand.

## New content

- New HTML page: add the page, links, sitemap, then sync. A catalogue file is created automatically.
- New top-level folder: sync creates `docs/03-pages/<folder>-section.md` if needed.
- New `assets/` folder: sync creates `docs/04-assets/catalog/<folder>.md`.
