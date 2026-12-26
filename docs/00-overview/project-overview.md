# Project overview

This repository is the public website for Nirajan Pokharel, a freelance SEO, AEO, and GEO specialist based in Bhaktapur, Nepal.

## What the project is

- Static HTML, CSS, and JavaScript
- No package manager, bundler, or build step
- Hosted on GitHub Pages from the repository root
- Relative internal links so the same files work on a custom domain and on a `*.github.io` project path

## Who it is for

B2B and SaaS brands that need organic search, AI-search visibility, paid acquisition, tracking, website work, or marketing automation.

## Main visitor journeys

1. Land on the home page and understand the offer.
2. Browse services, results, or the SEO vs AEO vs GEO guide.
3. Compare packages and build a plan.
4. Send the plan, or a short message, by WhatsApp or email.

## Canonical address

Page canonicals, Open Graph URLs, the sitemap, `robots.txt`, and `llms.txt` currently use `https://nirajan.p.com.np/`.

The `CNAME` file currently contains `nirajanp.com.np`. Those two host names must match before the custom domain is treated as settled. See [custom domain](../01-getting-started/custom-domain.md) and [known issues](../08-reference/known-issues.md).

## Measurement

Every HTML page loads Google Tag Manager container `GTM-ND86D336`. Configure GA4 and other tags inside Tag Manager, not as extra hard-coded snippets, unless a page has a specific reason.

## Related files outside `docs/`

- Root [`README.md`](../../README.md) keeps the short publish notes.
- [`scripts/sync-docs.py`](../../scripts/sync-docs.py) rebuilds generated documentation.
