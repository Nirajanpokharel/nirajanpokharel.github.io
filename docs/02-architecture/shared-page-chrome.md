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

Desktop and mobile menus list Services, Packages, Results, About, and Contact. The current section uses `aria-current="page"`.

The footer lists all service URLs, including B2B SaaS SEO, plus packages, case studies, the guide, free tools, about, contact, and privacy.

## Header behaviour

- Inner pages: sticky dark header
- Home: fixed header that becomes solid after the hero
- Below 980px the desktop nav hides and the Menu control appears
- Below 560px the header call-to-action hides
- The header call-to-action label is **Book a Strategy Call** and stays on one line

## When you change chrome

Copy the change to every HTML file. Then run `python scripts/sync-docs.py`. There is no include or template engine.
