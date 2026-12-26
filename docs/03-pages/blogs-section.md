# Blogs

The `blogs/` section is the article hub. It lists the existing SEO vs AEO vs GEO guide and two new notes. The guide keeps `/guides/seo-vs-aeo-vs-geo/`.

## Pages

| File | URL |
| --- | --- |
| `blogs/index.html` | `/blogs/` |
| `blogs/search-console-query-map/index.html` | `/blogs/search-console-query-map/` |
| `blogs/landing-page-before-traffic/index.html` | `/blogs/landing-page-before-traffic/` |

## Shared assets

- `assets/site.css` and `assets/site.js` on every blogs page

## Publishing

Add every blogs URL to `sitemap.xml` and `llms.txt`. Link `/blogs/` from Resources. Keep Google Tag Manager on every new HTML page. Article pages sit two folders deep, so asset prefixes are `../../`. Run `python scripts/sync-docs.py` after changes.

Full notes: [blogs.md](blogs.md).
