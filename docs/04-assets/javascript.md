# JavaScript

No libraries. Scripts are plain browser JavaScript.

## `assets/site.js`

Loaded with `defer` on every page.

- Closes the mobile menu on link click, outside click, and Escape
- Adds `.rv` reveal classes and observes them with `IntersectionObserver`
- On `/packages/`, scrolls to `#builder` when the hash is `#goal-*` or `#pkg-*`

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

Landing-page conversion checklist only, `defer`. Saves ticks in `localStorage`. No network request.

## `assets/keyword-intent.js`

Keyword-intent sorter only, `defer`. Labels pasted keywords with transparent rules and lets the visitor correct a label. No network request.

## `assets/builder.js`

Packages only. Depends on `window.SITE` for WhatsApp number, email, and package prices. Builds the summary and outbound message. Form submit is cancelled; send buttons validate on click.

## Inline scripts

- `document.documentElement.classList.add('js')` on every page
- Google Tag Manager in `<head>`
- 404 `<base>` repair
- `window.SITE` on the packages page

## Google Tag Manager

Container `GTM-ND86D336` is installed on every HTML page. Add GA4 and other tags in the Tag Manager interface. Do not paste a second copy of the container snippet.
