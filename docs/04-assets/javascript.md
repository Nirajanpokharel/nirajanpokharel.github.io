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

## `assets/builder.js`

Packages only. Depends on `window.SITE` for WhatsApp number, email, and package prices. Builds the summary and outbound message. Form submit is cancelled; send buttons validate on click.

## Inline scripts

- `document.documentElement.classList.add('js')` on every page
- Google Tag Manager in `<head>`
- 404 `<base>` repair
- `window.SITE` on the packages page

## Google Tag Manager

Container `GTM-ND86D336` is installed on every HTML page. Add GA4 and other tags in the Tag Manager interface. Do not paste a second copy of the container snippet.
