# Local preview

There is nothing to install for the website itself. Serve the repository root over HTTP so relative paths and the 404 page behave like production.

## Python

```bash
python -m http.server 8765
```

Open `http://127.0.0.1:8765/`.

## What to check

- Home page hero, tabs, and package cards
- A nested page such as `/services/seo/`
- `/packages/` plan builder
- `/privacy-policy/`
- `/tools/` and each tool URL under `/tools/`, including `/tools/seoaudit/` and `/tools/link-extractor/`
- A missing URL, which should show `404.html` on GitHub Pages

Google Tag Manager loads from `googletagmanager.com`. Local preview still requests that script if the network allows it.

## Documentation sync

Python 3 is required for documentation updates:

```bash
python scripts/sync-docs.py
```
