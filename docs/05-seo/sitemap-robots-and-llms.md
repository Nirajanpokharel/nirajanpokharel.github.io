# Sitemap, robots, and llms.txt

## `sitemap.xml`

Lists indexable URLs with `lastmod`. Update it when you add, remove, or substantially change a page. The 404 page stays out.

The sitemap currently lists 45 URLs: the service, package, case-study, guide, about, contact, and privacy pages, plus `/tools/` and all seventeen tool URLs, `/resources/`, `/checklists/` and four checklist pages, `/blogs/` and two blog articles, and both published case studies.

## `robots.txt`

Allows crawlers and points to the sitemap. If documentation should stay out of search results, add `Disallow: /docs/` and `Disallow: /scripts/`.

## `llms.txt`

A short machine-readable summary for AI assistants. It currently lists services, Resources, case studies, blogs, checklists, the FigsFlow study, the hreflang multi-region SaaS study, the guide, the free-tools hub, all seventeen tool URLs, packages, about, and contact. It does not list `/` or `/privacy-policy/`. The PPC and website-design lines may name the Creative Advertising and Conversion Experiences pillars. Those notes do not add URLs.

## Drift check

[`docs/_generated/url-map.md`](../_generated/url-map.md) compares HTML pages with the sitemap and `llms.txt` after every sync.
