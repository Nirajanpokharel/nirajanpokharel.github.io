# Adding or editing a page

## Edit an existing page

1. Change the HTML, CSS, or JavaScript.
2. If the title, description, canonical, or URL changed, update `sitemap.xml` and `llms.txt`.
3. If chrome changed, copy header and footer changes to every HTML file.
4. Keep the Google Tag Manager snippets in `<head>` and after `<body>`.
5. Run `python scripts/sync-docs.py`.

## Add a page

1. Create a folder with `index.html`, for example `guides/new-guide/index.html`.
2. Copy the shell from a page at the same depth so asset prefixes stay correct.
3. Set title, description, canonical, Open Graph, JSON-LD, H1, and breadcrumbs.
4. Install the same GTM snippets used on the other pages.
5. Link the page from the right hub, footer, sitemap, and `llms.txt`. A new free tool also needs a matching script in `assets/`, a hub card, and a note in [tools.md](../03-pages/tools.md). Tool pages sit two folders deep, so asset prefixes are `../../`.
6. Run `python scripts/sync-docs.py`.

The sync will:

- Create `docs/03-pages/catalog/<slug>.md`
- Refresh generated inventories
- Create `docs/03-pages/<folder>-section.md` if the top-level folder is new

## Remove a page

Delete the HTML, remove links, sitemap, and `llms.txt` entries, then run the sync. Generated catalogue files for missing pages are deleted. Hand-written notes stay until you remove them.
