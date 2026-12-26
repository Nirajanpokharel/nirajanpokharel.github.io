# Custom domain

## Current values

| Place | Host |
| --- | --- |
| HTML canonicals, Open Graph, JSON-LD | `https://nirajanp.com.np/` |
| `sitemap.xml`, `robots.txt`, `llms.txt` | `https://nirajanp.com.np/` |
| `CNAME` | `nirajanp.com.np` |

The public host is `nirajanp.com.np`. Canonicals, sitemap entries, the robots sitemap line, `llms.txt` links, Open Graph URLs, JSON-LD URLs, and the `CNAME` file all use that host. If the public domain changes, update every one of those places together.

## GitHub Pages steps

1. In **Settings > Pages**, enter the custom domain.
2. Add the DNS record GitHub requests at the domain provider.
3. Turn on **Enforce HTTPS** when GitHub offers it.

## After a domain change

Run `python scripts/sync-docs.py` and read [`docs/_generated/url-map.md`](../_generated/url-map.md) to confirm the detected canonical host.
