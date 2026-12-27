# JavaScript

No libraries. Scripts are plain browser JavaScript.

## `assets/site.js`

Loaded with `defer` on every page.

- Closes the mobile menu on link click, outside click, and Escape
- Opens the Resources dropdown on hover or focus, and closes it on mouse leave, focus leave, and Escape
- Adds `.rv` reveal classes and observes them with `IntersectionObserver`
- On `/packages/`, scrolls to `#builder` when the hash is `#goal-*` or `#pkg-*`

## `assets/hreflang-case.js`

Hreflang case study only, `defer`. Labels stacked table cells on small screens, draws the live set bars, draws the UK and US Ahrefs traffic chart from the published series, and copies code examples to the clipboard. No network request.

## `assets/home.js`

Home only, `defer`.

- WebGL sunrise on `#dawn`
- Header and WhatsApp visibility after the hero
- Word highlight on `.say`
- Scroll progress for `[data-p]`
- FigsFlow counter
- Accessible tabs
- Service picture swap
- Problem strip buttons
- First-30-days chips
- Timezone conversion for 09:00–17:00 Nepal

If WebGL fails, the static `<picture>` remains.

## `assets/seoaudit.js`

PageSpeed check only, `defer`. Validates an http or https URL, then calls Google PageSpeed Insights API v5 from the browser with no API key. Requests mobile first, then desktop. Shows four category scores and the main failing or warning audits. Surfaces Google’s error text when the API fails, including quota errors.

## `assets/link-extractor.js`

Link extractor only, `defer`. Validates one landing-page URL, retrieves that page’s HTML, and lists internal and external links. Same-origin pages are fetched directly. Other pages use cors.dev, then Corsfix, then AllOrigins. If HTML is not retrieved, the script shows an error and does not invent links.

## `assets/serp-preview.js`

SERP snippet preview only, `defer`. Updates a Google-like snippet from the title, URL, and meta description typed on the page. Warns when the title or description is likely to be truncated. No network request.

## `assets/meta-length.js`

Title and meta length checker only, `defer`. Counts characters and shows simple length guidance. No network request.

## `assets/utm-builder.js`

UTM builder only, `defer`. Adds campaign parameters to a base URL and offers a copy button. No network request.

## `assets/faq-schema.js`

FAQ schema generator only, `defer`. Turns question and answer pairs into FAQPage JSON-LD. No network request.

## `assets/llms-txt.js`

llms.txt generator only, `defer`. Builds a copyable and downloadable `llms.txt` draft from a site name, summary, and link lines. No network request.

## `assets/landing-checklist.js`

Landing-page conversion checklist only, `defer`. Saves ticks in `localStorage` under `np-landing-checklist`. No network request.

## `assets/checklist.js`

Shared script for the Resources checklists at `/checklists/seo-launch/`, `/checklists/tracking/`, `/checklists/international-seo/`, and `/checklists/answer-first/`. Saves ticks in `localStorage` using the key on `data-checklist`. No network request.

## `assets/keyword-intent.js`

Keyword-intent sorter only, `defer`. Labels pasted keywords with transparent rules and lets the visitor correct a label. No network request.

## `assets/on-page.js`

On-page snapshot only, `defer`. Validates one landing-page URL, retrieves that page’s HTML with the same path as the link extractor, and lists published title, description, headings, canonical, robots, Open Graph tags, and JSON-LD types. If HTML is not retrieved, the script shows an error and does not invent tags.

## `assets/query-map.js`

Search Console query mapper only, `defer`. Parses pasted comma- or tab-separated rows, or a local CSV, groups queries by page, flags a query on more than one URL, and labels likely intent with the same rules as the keyword-intent sorter. The file is read in the browser.

## `assets/redirect-map.js`

Redirect map builder only, `defer`. Pairs old and new http or https URLs and offers copy or CSV download. No network request.

## `assets/robots-txt.js`

robots.txt helper only, `defer`. Writes a draft from a crawl rule, optional disallow paths, and an optional sitemap URL. Warns if `Disallow: /` is present. No network request.

## `assets/og-preview.js`

Open Graph preview only, `defer`. Draws a share card from typed fields. Requests a remote image only when an image URL is entered.

## `assets/hreflang.js`

hreflang planner only, `defer`. Builds alternate link tags from market URLs and language codes, plus an optional x-default URL. No network request.

## `assets/answer-check.js`

Answer-first copy check only, `defer`. Checks a question heading and opening paragraph with visible writing rules. No network request.

## `assets/tracking-plan.js`

Tracking plan sheet only, `defer`. Builds a copyable markdown table of conversion events. No network request.

## `assets/builder.js`

Packages only. Depends on `window.SITE` for WhatsApp number, email, and package prices. Builds the summary and outbound message. Form submit is cancelled; send buttons validate on click.

## Inline scripts

- `document.documentElement.classList.add('js')` on every page
- Google Tag Manager in `<head>`
- 404 `<base>` repair
- `window.SITE` on the packages page

## Google Tag Manager

Container `GTM-ND86D336` is installed on every HTML page. Add GA4 and other tags in the Tag Manager interface. Do not paste a second copy of the container snippet.
