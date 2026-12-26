# Free tools

Hub: `tools/index.html` → `/tools/`

These pages sit beside the four service pillars. They do not replace service URLs, titles, or positioning copy.

| File | URL | Script |
| --- | --- | --- |
| `tools/index.html` | `/tools/` | none beyond `site.js` |
| `tools/seoaudit/index.html` | `/tools/seoaudit/` | `assets/seoaudit.js` |
| `tools/link-extractor/index.html` | `/tools/link-extractor/` | `assets/link-extractor.js` |
| `tools/serp-preview/index.html` | `/tools/serp-preview/` | `assets/serp-preview.js` |
| `tools/meta-length/index.html` | `/tools/meta-length/` | `assets/meta-length.js` |
| `tools/utm-builder/index.html` | `/tools/utm-builder/` | `assets/utm-builder.js` |
| `tools/faq-schema/index.html` | `/tools/faq-schema/` | `assets/faq-schema.js` |
| `tools/llms-txt/index.html` | `/tools/llms-txt/` | `assets/llms-txt.js` |
| `tools/landing-checklist/index.html` | `/tools/landing-checklist/` | `assets/landing-checklist.js` |
| `tools/keyword-intent/index.html` | `/tools/keyword-intent/` | `assets/keyword-intent.js` |

The hub lists all nine tools and still names the PageSpeed check and the free link extractor. Header navigation stays Services, Packages, Results, About, Contact. The footer More list links to `/tools/` on every page.

## PageSpeed check

The visitor pastes one `http` or `https` URL. The browser calls Google PageSpeed Insights API v5 at `https://www.googleapis.com/pagespeedonline/v5/runPagespeed` with categories performance, accessibility, best-practices, and seo. Mobile is requested first; desktop is requested if the mobile call succeeds. No API key is used.

The page shows the four scores, a short list of failing or warning audits, loading and error states, and a note that this is a PageSpeed and on-page check, not a full rankings, content, or backlink review.

Keyless PageSpeed requests currently share Google’s anonymous quota. If Google returns HTTP 429, the page shows that API error rather than invented scores.

## Link extractor

The visitor pastes one landing-page URL. The tool reads that single page only. Internal links share the page hostname. External links use another host. Each item shows the resolved `href` and anchor text when present. Counts are listed. Results can be copied or downloaded as CSV.

A browser cannot usually fetch another site’s HTML because of CORS. Same-origin pages on this website are fetched directly. Other pages are retrieved through keyless public helpers, in this order: cors.dev (`https://proxy.cors.dev/`), Corsfix (`https://proxy.corsfix.com/`), then AllOrigins (`https://api.allorigins.win/raw`). If retrieval fails, the page shows an error and does not invent links.

The pasted URL is sent to the helper from the visitor’s browser. This website does not receive it on a server. The extractor page and the privacy policy disclose that.

## Browser-only tools

These seven tools do not fetch a page, do not use an API key, and do not send pasted text off the visitor’s browser.

### SERP snippet preview

The visitor types a title, URL, and meta description. The page shows a Google-like snippet and warns when the title is longer than about 60 characters or the description is longer than about 160 characters. The preview clips at those lengths. This is a visual check, not a live Google result.

### Title and meta length checker

The visitor types a title and meta description. The page shows character counts and simple guidance: titles around 30 to 60 characters, descriptions around 70 to 160 characters.

### UTM builder

The visitor enters a base `http` or `https` URL plus `utm_source`, `utm_medium`, and `utm_campaign`. `utm_term` and `utm_content` are optional. Existing UTM parameters on the base URL are replaced. Other query parameters are kept. The tagged URL can be copied.

### FAQ schema generator

The visitor adds question and answer pairs. The tool writes FAQPage JSON-LD wrapped in a script tag. Empty pairs are skipped. A used pair needs both a question and an answer. The output can be copied. The page notes that the same questions should appear on the published page.

### llms.txt generator

The visitor enters a site name, a summary, and link lines. Accepted link forms include markdown links, `Title | https://example.com/page/`, or a bare URL. The draft can be copied or downloaded as `llms.txt`. The tool does not publish the file.

### Landing-page conversion checklist

The visitor ticks checks for offer, headline, proof, objections, call to action, form friction, and message match. Progress is stored in `localStorage` under `np-landing-checklist`. A reset button clears the ticks. Nothing is sent to this website.

### Keyword-intent sorter

The visitor pastes keywords, one per line. Each line is labelled informational, commercial, transactional, or navigational with a visible rule. The visitor can correct a label. Rules run in this order: navigational, transactional, commercial, then informational. If no stronger signal matches, the keyword is treated as informational.

## After results

Each tool page offers **Book a Strategy Call** → `/packages/#builder` and **Discuss Your SEO Growth** → `/contact/` after a result is shown.
