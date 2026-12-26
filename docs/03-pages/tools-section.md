# Tools

The `tools/` section holds seventeen free browser checks that sit beside the paid service pages. It does not change existing service URLs or the four-pillar positioning.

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
| `tools/on-page/index.html` | `/tools/on-page/` |
| `tools/query-map/index.html` | `/tools/query-map/` |
| `tools/redirect-map/index.html` | `/tools/redirect-map/` |
| `tools/robots-txt/index.html` | `/tools/robots-txt/` |
| `tools/og-preview/index.html` | `/tools/og-preview/` |
| `tools/hreflang/index.html` | `/tools/hreflang/` |
| `tools/answer-check/index.html` | `/tools/answer-check/` |
| `tools/tracking-plan/index.html` | `/tools/tracking-plan/` |

## Shared assets

- `assets/site.css` and `assets/site.js` on every tools page
- `assets/seoaudit.js` on the PageSpeed check
- `assets/link-extractor.js` on the link extractor
- `assets/on-page.js` on the on-page snapshot
- one matching script in `assets/` for each of the other browser-only tools

## Publishing

Add every tools URL to `sitemap.xml` and `llms.txt`. Link `/tools/` from the Resources menu, the footer More list, and from Services or Contact. Keep Google Tag Manager on every new HTML page. Run `python scripts/sync-docs.py` after changes.

Full behaviour notes: [tools.md](tools.md).
