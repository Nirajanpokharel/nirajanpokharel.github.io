# Service pages

Hub: `services/index.html` → `/services/`

## Detail pages

| Path | Photograph stem |
| --- | --- |
| `/services/seo/` | `theodolite` |
| `/services/ai-search-optimisation/` | `lens` |
| `/services/b2b-saas-seo/` | none (text hero) |
| `/services/international-seo/` | `armillary` |
| `/services/ppc-paid-social/` | `lantern` |
| `/services/analytics-tracking/` | `scale` |
| `/services/website-design/` | `dividers` |
| `/services/marketing-automation/` | `clockwork` |

Most detail pages use `.phero.pic` with `*-1100.webp` and a `srcset` that also lists `*-640.webp`.

## Shared outline

1. Hero, breadcrumbs, WhatsApp and plan-builder links
2. What you get
3. Proof
4. Process
5. Where AI helps vs what Nirajan decides
6. FAQ with matching `FAQPage` JSON-LD
7. Related cards
8. Closing call to action

## Count mismatch

The home page and services hub say “seven services”. The footer and sitemap also include B2B SaaS SEO, which makes eight service URLs. Keep those lists in agreement when you add or rename a service.

## New service checklist

1. Copy an existing `services/<slug>/index.html`.
2. Update title, description, canonical, Open Graph, JSON-LD, H1, and body.
3. Add the URL to the services hub, footer on every page, `sitemap.xml`, and `llms.txt`.
4. Add photographs to `assets/img/` if the page uses a picture hero.
5. Run `python scripts/sync-docs.py`.
