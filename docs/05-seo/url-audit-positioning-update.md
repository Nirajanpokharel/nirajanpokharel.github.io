# URL audit for the positioning update

This note records the public URL and metadata inventory taken before the business-outcome positioning copy change. Public paths were not renamed, moved, or redirected.

Canonical host: `https://nirajanp.com.np/`  
`CNAME`: `nirajanp.com.np`  
Redirects: none. This is a static GitHub Pages site. Unknown paths are served by `404.html`.

## Indexable URLs (sitemap and HTML)

| Public URL | File | Canonical |
| --- | --- | --- |
| `/` | `index.html` | `https://nirajanp.com.np/` |
| `/services/` | `services/index.html` | `https://nirajanp.com.np/services/` |
| `/services/seo/` | `services/seo/index.html` | `https://nirajanp.com.np/services/seo/` |
| `/services/ai-search-optimisation/` | `services/ai-search-optimisation/index.html` | `https://nirajanp.com.np/services/ai-search-optimisation/` |
| `/services/b2b-saas-seo/` | `services/b2b-saas-seo/index.html` | `https://nirajanp.com.np/services/b2b-saas-seo/` |
| `/services/international-seo/` | `services/international-seo/index.html` | `https://nirajanp.com.np/services/international-seo/` |
| `/services/ppc-paid-social/` | `services/ppc-paid-social/index.html` | `https://nirajanp.com.np/services/ppc-paid-social/` |
| `/services/analytics-tracking/` | `services/analytics-tracking/index.html` | `https://nirajanp.com.np/services/analytics-tracking/` |
| `/services/website-design/` | `services/website-design/index.html` | `https://nirajanp.com.np/services/website-design/` |
| `/services/marketing-automation/` | `services/marketing-automation/index.html` | `https://nirajanp.com.np/services/marketing-automation/` |
| `/packages/` | `packages/index.html` | `https://nirajanp.com.np/packages/` |
| `/case-studies/` | `case-studies/index.html` | `https://nirajanp.com.np/case-studies/` |
| `/case-studies/figsflow-saas-seo/` | `case-studies/figsflow-saas-seo/index.html` | `https://nirajanp.com.np/case-studies/figsflow-saas-seo/` |
| `/about/` | `about/index.html` | `https://nirajanp.com.np/about/` |
| `/contact/` | `contact/index.html` | `https://nirajanp.com.np/contact/` |
| `/privacy-policy/` | `privacy-policy/index.html` | `https://nirajanp.com.np/privacy-policy/` |
| `/guides/seo-vs-aeo-vs-geo/` | `guides/seo-vs-aeo-vs-geo/index.html` | `https://nirajanp.com.np/guides/seo-vs-aeo-vs-geo/` |

Non-indexable: `/404.html` (`404.html`), `robots` = `noindex`, no canonical.

At the time of that audit, `sitemap.xml` listed the 17 indexable URLs above. `robots.txt` allows `/` and points to `https://nirajanp.com.np/sitemap.xml`. The live sitemap now also lists the free-tool URLs; see the later section below.

## What the positioning update was allowed to change

- Visible body copy, headings, and CTA labels
- Header CTA label, keeping `packages/#builder` as the destination

## What stayed frozen

- Every public URL, slug, trailing slash, and file path
- Title tags, meta descriptions, Open Graph tags, Twitter card type
- Canonical URLs and JSON-LD
- `sitemap.xml` locs and `robots.txt`
- Robots meta (`index,follow…` on indexable pages; `noindex` on 404)
- Navigation destinations: Services, Packages, Results, About, Contact, footer links
- GTM `GTM-ND86D336`, favicon links, portrait, plan builder, WhatsApp, email, LinkedIn

## After-change check

A post-edit comparison of HTML files, canonicals, titles, meta descriptions, Open Graph tags, JSON-LD hashes, robots meta, GTM, favicon links, `sitemap.xml`, `robots.txt`, and `CNAME` found no URL or metadata drift. Internal relative links still resolve to existing files. Canonical host remains `https://nirajanp.com.np/`.

## Later pillar expansion

A later Creative Advertising and Conversion Experiences expansion regrouped services on `/` and `/services/` and expanded copy on `/services/ppc-paid-social/` and `/services/website-design/`. Public URLs, canonicals, titles, meta descriptions, Open Graph, JSON-LD, sitemap locs, and `robots.txt` stayed frozen. No new HTML routes were added.

## Later free tools

Free-tool pages were added after that audit. They did not rename existing service URLs. Later resource pages added `/resources/`, `/checklists/`, and `/blogs/`, and header navigation changed from Results to Resources. The live sitemap now lists 44 URLs. The current inventory is in [`docs/_generated/url-map.md`](../_generated/url-map.md). Behaviour notes are in [free tools](../03-pages/tools.md) and [resources](../03-pages/resources.md).

See also [metadata, canonicals, and schema](metadata-canonicals-and-schema.md) and [sitemap, robots, and llms.txt](sitemap-robots-and-llms.md).
