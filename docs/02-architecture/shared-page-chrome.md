# Shared page chrome

Every HTML page repeats the same shell.

## Order

1. Google Tag Manager snippet at the start of `<head>`
2. Metadata, favicon files, fonts, CSS, JSON-LD
3. Google Tag Manager `<noscript>` immediately after `<body>`
4. Skip link
5. Header with logo, desktop nav, mobile `<details class="menu">`, and **Book a Strategy Call**
6. `<main id="main">`
7. Footer
8. WhatsApp floating button
9. `site.js`, plus page scripts

## Navigation

Desktop and mobile menus list Services, Packages, Resources, About, and Contact. The current section uses `aria-current="page"`. Resource pages, including tools, checklists, blogs, guides, and case studies, mark Resources as current.

On a computer, hovering or focusing **Resources** opens Tools, Checklists, Blogs, and Case studies. Clicking **Resources** opens `/resources/`. On a phone, Menu lists Resources and those four destinations.

The footer lists all service URLs, including B2B SaaS SEO, plus packages, resources, free tools, checklists, blogs, case studies, the guide, about, contact, and privacy.

## Header behaviour

- Inner pages: sticky dark header
- Home: fixed header that becomes solid after the hero
- Below 980px the desktop nav hides and the Menu control appears
- Below 560px the header call-to-action hides
- The header call-to-action label is **Book a Strategy Call** and stays on one line
- `site.js` opens the Resources menu on hover, focus, and `.open`, and closes it on mouse leave, focus leave, and Escape

## When you change chrome

Copy the change to every HTML file. Then run `python scripts/sync-docs.py`. There is no include or template engine.
