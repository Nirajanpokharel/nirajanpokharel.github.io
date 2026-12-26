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
| `tools/on-page/index.html` | `/tools/on-page/` | `assets/on-page.js` |
| `tools/query-map/index.html` | `/tools/query-map/` | `assets/query-map.js` |
| `tools/redirect-map/index.html` | `/tools/redirect-map/` | `assets/redirect-map.js` |
| `tools/robots-txt/index.html` | `/tools/robots-txt/` | `assets/robots-txt.js` |
| `tools/og-preview/index.html` | `/tools/og-preview/` | `assets/og-preview.js` |
| `tools/hreflang/index.html` | `/tools/hreflang/` | `assets/hreflang.js` |
| `tools/answer-check/index.html` | `/tools/answer-check/` | `assets/answer-check.js` |
| `tools/tracking-plan/index.html` | `/tools/tracking-plan/` | `assets/tracking-plan.js` |

The hub lists all seventeen tools and still names the PageSpeed check and the free link extractor. Header navigation lists Services, Packages, Resources, About, Contact. Hovering Resources opens Tools, Checklists, Blogs, and Case studies. The footer More list links to `/resources/`, `/tools/`, `/checklists/`, and `/blogs/` on every page. The tools hub also links to those related resource pages.

## PageSpeed check

The visitor pastes one `http` or `https` URL. The browser calls Google PageSpeed Insights API v5 at `https://www.googleapis.com/pagespeedonline/v5/runPagespeed` with categories performance, accessibility, best-practices, and seo. Mobile is requested first; desktop is requested if the mobile call succeeds. No API key is used.

The page shows the four scores, a short list of failing or warning audits, loading and error states, and a note that this is a PageSpeed and on-page check, not a full rankings, content, or backlink review.

Keyless PageSpeed requests currently share Google’s anonymous quota. If Google returns HTTP 429, the page shows that API error rather than invented scores.

## Link extractor

The visitor pastes one landing-page URL. The tool reads that single page only. Internal links share the page hostname. External links use another host. Each item shows the resolved `href` and anchor text when present. Counts are listed. Results can be copied or downloaded as CSV.

A browser cannot usually fetch another site’s HTML because of CORS. Same-origin pages on this website are fetched directly. Other pages are retrieved through keyless public helpers, in this order: cors.dev (`https://proxy.cors.dev/`), Corsfix (`https://proxy.corsfix.com/`), then AllOrigins (`https://api.allorigins.win/raw`). If retrieval fails, the page shows an error and does not invent links.

The pasted URL is sent to the helper from the visitor’s browser. This website does not receive it on a server. The extractor page and the privacy policy disclose that.

## On-page snapshot

The visitor pastes one landing-page URL. The tool uses the same retrieval path as the link extractor, then lists the published title, meta description, robots value, canonical, H1s, Open Graph tags, Twitter card, `html` lang, and JSON-LD types. Missing tags are shown as not published. If HTML cannot be retrieved, the page shows an error and does not invent tags. This is a snapshot of published tags, not a rankings review.

The pasted URL is sent to cors.dev, Corsfix, or AllOrigins from the visitor’s browser when the page is not on this website. The snapshot page and the privacy policy disclose that.

## Browser-only tools

These tools do not fetch a third-party page through a CORS helper, do not use an API key, and keep pasted text in the visitor’s browser. The Open Graph preview requests a remote image only when the visitor enters an image URL.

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

### Search Console query mapper

The visitor pastes rows or uploads a CSV. Accepted forms include a header with Query and Page columns, or `query, page` lines. Clicks, impressions, and position are kept when those columns exist. The mapper groups queries by page and flags a query that appears on more than one URL. Intent labels use the same rules as the keyword-intent sorter. The file is read in the browser and is not uploaded to this website.

### Redirect map builder

The visitor pastes old URLs and new URLs, one per line, in the same order. The lists must have the same number of `http` or `https` URLs. The tool pairs them, flags identical pairs, and offers copy or CSV download. It does not install redirects on a server or CMS.

### robots.txt helper

The visitor chooses Allow all crawlers, or Allow all then disallow listed paths, and can add a sitemap URL. The draft can be copied or downloaded. If a listed path is `/`, the tool warns that `Disallow: /` would block the whole site. The helper does not publish the file.

### Open Graph preview

The visitor types a title, description, page URL, and optional image URL. The page draws a share-card preview. Networks crop images and rewrite titles, so this is a planning check. If an image URL is entered, the browser requests that image.

### hreflang planner

The visitor adds market URLs and language codes such as `en-GB`. An optional x-default URL can be added. Duplicate codes or URLs are rejected. The planner writes the same alternate tags for the visitor to copy onto each matching page. It does not check the live pages.

### Answer-first copy check

The visitor pastes a question heading and an opening paragraph. The check looks at whether the heading reads as a question, whether the first sentence is a short answer, whether it reuses key words from the heading, and whether it only repeats the question. It does not test Google, ChatGPT, or any other assistant, and it does not score citations.

### Tracking plan sheet

The sheet starts with enquiry, demo request, and purchase. The visitor can add events. Each used row needs a conversion name, a GA4 event, and where it fires. The plan can be copied as a markdown table. The sheet does not install tags and does not connect to Google Analytics.

## After results

Each tool page offers **Book a Strategy Call** → `/packages/#builder` and **Discuss Your SEO Growth** → `/contact/` after a result is shown.
