# System architecture

The site is a folder of static files. The browser requests a path, GitHub Pages returns a file, and a small amount of JavaScript adds motion, menus, and the plan builder.

```
Visitor
  -> GitHub Pages (root)
    -> HTML page
      -> assets/site.css + page CSS
      -> assets/site.js + page JS
      -> Google Tag Manager (GTM-ND86D336)
```

## Layers

| Layer | Responsibility |
| --- | --- |
| HTML | Content, metadata, JSON-LD, shared header and footer |
| `assets/site.css` | Shared layout, type, colour, and components |
| `assets/home.css` | Home-only layout and motion |
| `assets/site.js` | Mobile menu, reveal-on-scroll, hash scroll to the builder |
| `assets/home.js` | Home hero shader, tabs, counters, timezone tool |
| `assets/builder.js` | Package plan builder |
| `assets/seoaudit.js` | Browser PageSpeed Insights check |
| `assets/link-extractor.js` | Single-page link extractor |
| `assets/serp-preview.js` | SERP snippet preview |
| `assets/meta-length.js` | Title and meta length checker |
| `assets/utm-builder.js` | UTM campaign URL builder |
| `assets/faq-schema.js` | FAQPage JSON-LD generator |
| `assets/llms-txt.js` | llms.txt draft generator |
| `assets/landing-checklist.js` | Landing-page conversion checklist |
| `assets/keyword-intent.js` | Keyword-intent sorter |
| `assets/on-page.js` | On-page snapshot |
| `assets/query-map.js` | Search Console query mapper |
| `assets/redirect-map.js` | Redirect map builder |
| `assets/robots-txt.js` | robots.txt helper |
| `assets/og-preview.js` | Open Graph preview |
| `assets/hreflang.js` | hreflang planner |
| `assets/answer-check.js` | Answer-first copy check |
| `assets/tracking-plan.js` | Tracking plan sheet |
| GTM | Measurement tags configured in Google Tag Manager |

## What the site does not have

- No server-side form handling
- No CMS
- No client-side router
- No third-party font CDN

The plan builder never posts to this website. It opens WhatsApp or the visitor’s email app.

## Adding behaviour

Prefer a new file in `assets/` when a feature is page-specific. Keep shared chrome and tokens in `site.css` and `site.js`. After adding a file, run the documentation sync so the inventories pick it up.
