# Tools

The `tools/` section holds free browser checks that sit beside the paid service pages. It does not change existing service URLs or the four-pillar positioning.

## Pages

| File | URL |
| --- | --- |
| `tools/index.html` | `/tools/` |
| `tools/seoaudit/index.html` | `/tools/seoaudit/` |
| `tools/link-extractor/index.html` | `/tools/link-extractor/` |
| `tools/serp-preview/index.html` | `/tools/serp-preview/` |
| `tools/meta-length/index.html` | `/tools/meta-length/` |
| `tools/utm-builder/index.html` | `/tools/utm-builder/` |
| `tools/faq-schema/index.html` | `/tools/faq-schema/` |
| `tools/llms-txt/index.html` | `/tools/llms-txt/` |
| `tools/landing-checklist/index.html` | `/tools/landing-checklist/` |
| `tools/keyword-intent/index.html` | `/tools/keyword-intent/` |

## Shared assets

- `assets/site.css` and `assets/site.js` on every tools page
- `assets/seoaudit.js` on the PageSpeed check
- `assets/link-extractor.js` on the link extractor
- one matching script in `assets/` for each of the seven browser-only tools

## Publishing

Add every tools URL to `sitemap.xml` and `llms.txt`. Link `/tools/` from the footer More list, and from Services or Contact. Keep Google Tag Manager on every new HTML page. Run `python scripts/sync-docs.py` after changes.

Full behaviour notes: [tools.md](tools.md).
