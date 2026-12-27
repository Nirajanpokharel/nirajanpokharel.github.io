# CSS design system

## Files

| File | Used on |
| --- | --- |
| `assets/site.css` | Every page |
| `assets/home.css` | Home only |
| Inline `<style>` | Packages builder; about jobs and tools |

## Tokens

Brand values live on `:root` in `site.css`. The reference list is in [design tokens](../08-reference/design-tokens.md).

## Type

- Display: Cormorant Garamond
- Body: Manrope
- Both are self-hosted `woff2` files

## Components

Common classes: `.band`, `.wrap`, `.h2`, `.lead`, `.btn` with `.p` `.d` `.s` `.inv`, `.grain`, `.card`, `.faq` / `details.q`, `.pk`, `.cta`, `footer.site`, `.wa`, `.rv`.

Free-tool pages also use `.toolform`, `.toolform.wide`, `.scores`, `.auditlist`, `.linkgrid`, `.linklist`, `.serpbox`, `.lengrid`, `.faqpair`, `.codeout`, `.checklist`, `.intenttable`, `.snaplist`, `.querypage`, `.ogcard`, `.hreflangrow`, and `.trackrow` in `assets/site.css`. `.codeout` wraps long lines so tool output stays readable on a narrow screen.

The Resources menu uses `.navdrop`, `.navdrop-menu`, and `.menu nav a.sub`. The dropdown opens on hover, focus, or `.open`.

Four-pillar presentation uses `.pillars`, `.pillar`, `.sayline`, `.pgroup`, `.story`, `.caps`, and `.honour` in `assets/site.css`. Homepage service groups also use `.svc .phead` in `assets/home.css`.

Inner heroes use `.phero`. Picture heroes add `.pic`. The About hero also uses `.aboutpic` so the portrait stays framed on the right.

The long hreflang case study uses `.study-page`, `.studynav`, `.study-two`, `.studycode`, `.studyblk`, `.studybars`, `.studychart`, and related table styles in `assets/site.css`. Those rules are scoped to the study page so other pages keep the existing layout.

## Motion

Reveal animations run only when `html` has class `js` and the visitor has not requested reduced motion. Print styles hide the header, menu, and WhatsApp button.

## Live CSS inventory

See [`docs/_generated/asset-catalog.md`](../_generated/asset-catalog.md) and [`docs/04-assets/catalog/`](catalog/).
