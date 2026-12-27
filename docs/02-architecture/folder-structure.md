# Folder structure

## Site files

```
/
  index.html
  404.html
  CNAME
  robots.txt
  sitemap.xml
  llms.txt
  og.jpg
  favicon.ico
  favicon-32x32.png
  apple-touch-icon.png
  .nojekyll
  about/index.html
  contact/index.html
  packages/index.html
  privacy-policy/index.html
  services/index.html
  services/<service-slug>/index.html
  case-studies/index.html
  case-studies/<study-slug>/index.html
  guides/<guide-slug>/index.html
  resources/index.html
  checklists/index.html
  checklists/<checklist-slug>/index.html
  blogs/index.html
  blogs/<article-slug>/index.html
  tools/index.html
  tools/seoaudit/index.html
  tools/link-extractor/index.html
  tools/serp-preview/index.html
  tools/meta-length/index.html
  tools/utm-builder/index.html
  tools/faq-schema/index.html
  tools/llms-txt/index.html
  tools/landing-checklist/index.html
  tools/keyword-intent/index.html
  tools/on-page/index.html
  tools/query-map/index.html
  tools/redirect-map/index.html
  tools/robots-txt/index.html
  tools/og-preview/index.html
  tools/hreflang/index.html
  tools/answer-check/index.html
  tools/tracking-plan/index.html
  assets/
    site.css
    site.js
    home.css
    home.js
    builder.js
    seoaudit.js
    link-extractor.js
    serp-preview.js
    meta-length.js
    utm-builder.js
    faq-schema.js
    llms-txt.js
    landing-checklist.js
    keyword-intent.js
    on-page.js
    query-map.js
    redirect-map.js
    robots-txt.js
    og-preview.js
    hreflang.js
    hreflang-case.js
    answer-check.js
    tracking-plan.js
    checklist.js
    fonts/
    img/
```

## Documentation files

```
docs/
  README.md
  00-overview/
  01-getting-started/
  02-architecture/
  03-pages/
    catalog/          generated per HTML page
  04-assets/
    catalog/          generated per assets folder
  05-seo/
  06-content/
  07-operations/
  08-reference/
  09-maintenance/
  _generated/
  _templates/
```

## Tooling

```
scripts/sync-docs.py
scripts/sync-docs.cmd
.cursor/rules/
.cursor/hooks/
.cursor/skills/
```

A live tree is in [`docs/_generated/folder-map.md`](../_generated/folder-map.md) and [`docs/_generated/file-inventory.md`](../_generated/file-inventory.md).

## New folders

If you add a new top-level content folder such as `blog/`, the sync creates `docs/03-pages/blog-section.md` when that note does not already exist. If you add a new folder under `assets/`, the sync creates a matching file in `docs/04-assets/catalog/`.
