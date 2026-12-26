# URL and path conventions

## Public URLs

Pretty URLs use a folder and `index.html`:

| File | Public path |
| --- | --- |
| `index.html` | `/` |
| `about/index.html` | `/about/` |
| `services/seo/index.html` | `/services/seo/` |
| `404.html` | `/404.html` |

There is no `/guides/` index page. The only guide lives at `/guides/seo-vs-aeo-vs-geo/`.

Free tools use `/tools/` and one folder per tool, including `/tools/seoaudit/`, `/tools/link-extractor/`, `/tools/serp-preview/`, `/tools/meta-length/`, `/tools/utm-builder/`, `/tools/faq-schema/`, `/tools/llms-txt/`, `/tools/landing-checklist/`, `/tools/keyword-intent/`, `/tools/on-page/`, `/tools/query-map/`, `/tools/redirect-map/`, `/tools/robots-txt/`, `/tools/og-preview/`, `/tools/hreflang/`, `/tools/answer-check/`, and `/tools/tracking-plan/`.

## Relative asset paths

| Page depth | Example file | Prefix to site root |
| --- | --- | --- |
| 0 | `index.html`, `404.html` | `./` |
| 1 | `about/index.html` | `../` |
| 2 | `services/seo/index.html` | `../../` |

Stylesheets, scripts, fonts, images, and favicon files must use the correct prefix for the page depth. Root pages use `./favicon.ico`; one-level pages use `../favicon.ico`; nested pages use `../../favicon.ico`.

## Home page exception

Home chrome uses `./services/`. Some in-page home links omit `./` (`packages/#builder`). Both work from `/`.

## 404 path repair

`404.html` rewrites `<base>` when the host is `*.github.io` or `localhost` and the first path segment looks like a repository name. Nested missing URLs still need that repair so CSS can load.
