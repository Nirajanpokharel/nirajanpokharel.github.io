# Checklists

The `checklists/` section holds working lists for SEO launch, tracking, international SEO, and answer-first copy. The landing-page conversion checklist stays at `/tools/landing-checklist/` and is listed on the checklists hub.

## Pages

| File | URL |
| --- | --- |
| `checklists/index.html` | `/checklists/` |
| `checklists/seo-launch/index.html` | `/checklists/seo-launch/` |
| `checklists/tracking/index.html` | `/checklists/tracking/` |
| `checklists/international-seo/index.html` | `/checklists/international-seo/` |
| `checklists/answer-first/index.html` | `/checklists/answer-first/` |

## Shared assets

- `assets/site.css` and `assets/site.js` on every checklist page
- `assets/checklist.js` on the four new checklist pages

## Publishing

Add every checklist URL to `sitemap.xml` and `llms.txt`. Link `/checklists/` from Resources. Keep Google Tag Manager on every new HTML page. Checklist pages sit two folders deep, so asset prefixes are `../../`. Run `python scripts/sync-docs.py` after changes.

Full notes: [checklists.md](checklists.md).
