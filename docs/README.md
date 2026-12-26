# Project documentation

This folder is the source of truth for how the Nirajan Pokharel website is built, published, and maintained.

Start here, then open the numbered folders in order if you are new to the project.

## Map

| Folder | Purpose |
| --- | --- |
| [`00-overview/`](00-overview/) | What the site is, and terms used in these docs |
| [`01-getting-started/`](01-getting-started/) | Preview locally, publish, and attach the custom domain |
| [`02-architecture/`](02-architecture/) | How pages, paths, and shared chrome fit together |
| [`03-pages/`](03-pages/) | Page-by-page notes and a live catalogue |
| [`04-assets/`](04-assets/) | CSS, JavaScript, images, and fonts |
| [`05-seo/`](05-seo/) | Metadata, schema, sitemap, robots, `llms.txt`, and URL audits |
| [`06-content/`](06-content/) | Brand, contact details, packages, and copy sources |
| [`07-operations/`](07-operations/) | How to add pages, change prices, and publish |
| [`08-reference/`](08-reference/) | Design tokens and known issues |
| [`09-maintenance/`](09-maintenance/) | Naming rules and automatic documentation sync |
| [`_generated/`](_generated/) | Inventories rebuilt from the repository |
| [`_templates/`](_templates/) | Templates used when new files are created |

## Naming conventions

- Folders use numbered kebab-case: `03-pages`, `07-operations`.
- Hand-written files use kebab-case: `custom-domain.md`.
- Generated catalogues use the page slug: `services-seo.md`.
- Generated files start with `generated: true`. Do not edit them by hand.

## Keep documentation current

After any site change, run:

```bash
python scripts/sync-docs.py
```

Check freshness without writing files:

```bash
python scripts/sync-docs.py --check
```

Cursor also runs the sync after file edits. Details: [`09-maintenance/automatic-sync.md`](09-maintenance/automatic-sync.md).

## Live inventories

- [Page catalogue](_generated/page-catalog.md)
- [File inventory](_generated/file-inventory.md)
- [Asset catalogue](_generated/asset-catalog.md)
- [URL map](_generated/url-map.md)
- [Folder map](_generated/folder-map.md)
- [Last sync](_generated/last-sync.md)
