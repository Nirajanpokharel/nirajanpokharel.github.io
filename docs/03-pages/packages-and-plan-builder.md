# Packages and plan builder

File: `packages/index.html`  
URL: `/packages/`  
Script: `assets/builder.js` (not deferred)  
Config: inline `window.SITE`

## Packages

| ID | Name | Starting price |
| --- | --- | --- |
| `starter` | Starter | $150 / month |
| `growth` | Growth | $350 / month |
| `scale` | Scale | $500 / month |

Ad spend is paid separately. Final scope is agreed on a free 30-minute call. The packages lead can mention campaign creative and landing pages when those are the gap. Package names, prices, ticks, add-on IDs, and the plan builder are unchanged.

## Plan builder (`#builder`)

Three steps:

1. Goal: organic, AI, ads, tracking, website, automation
2. Package, markets, add-ons
3. Name and optional contact details plus a preferred call time

`builder.js` recommends a package from the goal unless the visitor changes the package. It converts the chosen time into Nepal time and builds WhatsApp, `mailto:`, and clipboard messages.

Hash links:

- `#goal-organic`, `#goal-ai`, `#goal-ads`, `#goal-tracking`, `#goal-website`, `#goal-automation`
- `#pkg-starter`, `#pkg-growth`, `#pkg-scale`

Nothing is stored on a server. Validation requires a goal and a name.

## Page-local CSS

Builder layout lives in a `<style>` block on `packages/index.html` (`.bld`, `.opts`, `.opt`, `.fields`, `.sum`, `.send`).
