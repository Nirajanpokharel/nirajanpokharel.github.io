# Publishing checklist

- [ ] Local preview of home, one service, packages, privacy, `/tools/`, a sample tool page, and a missing URL
- [ ] Canonical host matches `CNAME`, sitemap, robots, and `llms.txt`
- [ ] New or removed pages are linked in nav or footer as intended
- [ ] `sitemap.xml` `lastmod` values are current
- [ ] Prices match across HTML, JSON-LD, and `window.SITE`
- [ ] GTM container `GTM-ND86D336` is present on every HTML page
- [ ] Privacy policy still matches what the site actually does
- [ ] `python scripts/sync-docs.py --check` passes
- [ ] Case-study figures are approved for publication
- [ ] After deploy, confirm the live home page and Tag Manager preview
