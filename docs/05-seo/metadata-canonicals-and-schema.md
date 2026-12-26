# Metadata, canonicals, and schema

## Every indexable page

- `lang="en-GB"`
- Unique `<title>` and meta description
- `robots` allowing index and follow, with large image previews
- Canonical URL on `https://nirajanp.com.np/`
- Open Graph title, description, URL, and `og.jpg`
- `twitter:card` = `summary_large_image`
- Favicon links to `favicon.ico`, `favicon-32x32.png`, and `apple-touch-icon.png`
- JSON-LD `@graph` with `WebSite`, `Person`, and usually `ProfessionalService`

## Page types

| Page | Extra schema |
| --- | --- |
| Home | `WebPage`, `FAQPage` |
| About | `ProfilePage`, breadcrumbs |
| Contact | `ContactPage`, breadcrumbs |
| Packages | `OfferCatalog`, `FAQPage`, breadcrumbs |
| Service detail | `Service`, `FAQPage`, breadcrumbs |
| Guide, FigsFlow study, and new blog articles | `Article`, breadcrumbs |
| Free tools hub | `CollectionPage`, `ItemList` of all seventeen tools, breadcrumbs |
| Individual free tools | `WebPage`, `SoftwareApplication`, breadcrumbs |
| Resources, checklists, and blogs hubs | `WebPage`, breadcrumbs; `/resources/` also has `CollectionPage` |
| 404 | Empty graph, `noindex`, no canonical |

The business-outcome positioning update changed visible copy only. Titles, descriptions, Open Graph, canonicals, and JSON-LD were not edited. Inventory: [URL audit for the positioning update](url-audit-positioning-update.md).

The later Creative Advertising and Conversion Experiences expansion also changed visible body copy and service grouping only. Titles, descriptions, Open Graph, canonicals, JSON-LD, sitemap locs, and existing public URLs stayed frozen.

The free-tools pages added later have their own titles, descriptions, canonicals, Open Graph tags, and JSON-LD. They did not rename or retitle the existing service URLs. The hub title stayed `Free SEO Tools for Snippets, Pages and Campaigns | Nirajan Pokharel`. The hub description and `ItemList` were updated when tools were added.

The Resources, checklists, and blogs pages added after that also have their own titles, descriptions, canonicals, Open Graph tags, and JSON-LD. Header navigation changed from Results to Resources. Existing page titles and canonicals stayed the same.

## Rules

- Canonical, `og:url`, and sitemap `<loc>` must match.
- FAQ visible on the page must match `FAQPage` JSON-LD.
- Package prices in `OfferCatalog` must match the visible cards and `window.SITE`.
- After metadata edits, run the documentation sync and read [`url-map.md`](../_generated/url-map.md).

Twitter tags currently stop at the card type. Add title, description, and image tags if you want fuller cards.
