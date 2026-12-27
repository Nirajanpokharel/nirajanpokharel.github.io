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

## Four pillars on existing URLs

`/services/` groups the eight service pages into four pillars. No new public routes were added.

| Pillar | Existing URLs |
| --- | --- |
| Search Visibility | `/services/seo/`, `/services/ai-search-optimisation/`, `/services/b2b-saas-seo/`, `/services/international-seo/` |
| Creative Advertising | `/services/ppc-paid-social/` |
| Conversion Experiences | `/services/website-design/` |
| Growth Intelligence | `/services/analytics-tracking/`, `/services/marketing-automation/` |

Creative advertising copy lives on the PPC page: scripts, concepts, hooks, UGC-style scripts, and campaign messaging. Landing-page strategy, conversion copy, structure, and UX recommendations live on the website-design page. Build claims stay within the existing FigsFlow, WordPress, custom CMS, and static HTML work. Filming and specialist production are described as partner or in-house team work.

Honest limits: campaign management and website build are documented executed work. Scriptwriting and conversion-copy strategy are offered services. The FigsFlow CMS build was collaboration with developers and the SEO Lead. This site does not publish advertising results.

## Shared outline

1. Hero, breadcrumbs, WhatsApp and plan-builder links
2. What you get
3. Proof
4. Process
5. Where AI helps vs what Nirajan decides
6. FAQ with matching `FAQPage` JSON-LD
7. Related cards
8. Closing call to action

## Service count

The home page and services hub now present four pillars and all eight service URLs, including B2B SaaS SEO. Footer destinations stay the same, with Resources, free tools, checklists, and blogs added to the More list. The services hub also links to `/resources/` and the free tools, including the PageSpeed check, the link extractor, the on-page snapshot, and helpers for snippets, redirects, hreflang, and tracking plans.

The international SEO page still uses the FigsFlow proof card. It now also links to `/case-studies/hreflang-multi-region-saas/`. Existing service titles, canonicals, and FigsFlow figures were left unchanged.

## New service checklist

1. Copy an existing `services/<slug>/index.html`.
2. Update title, description, canonical, Open Graph, JSON-LD, H1, and body.
3. Add the URL to the services hub, footer on every page, `sitemap.xml`, and `llms.txt`.
4. Add photographs to `assets/img/` if the page uses a picture hero.
5. Run `python scripts/sync-docs.py`.
