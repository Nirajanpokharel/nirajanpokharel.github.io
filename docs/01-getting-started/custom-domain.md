# Custom domain

## Current values

| Place | Host |
| --- | --- |
| HTML canonicals, Open Graph, JSON-LD | `https://nirajan.p.com.np/` |
| `sitemap.xml`, `robots.txt`, `llms.txt` | `https://nirajan.p.com.np/` |
| `CNAME` | `nirajanp.com.np` |

These must be the same host. Pick one public domain, then update every canonical, sitemap entry, robots sitemap line, `llms.txt` link, Open Graph URL, JSON-LD URL, and the `CNAME` file.

## GitHub Pages steps

1. In **Settings > Pages**, enter the custom domain.
2. Add the DNS record GitHub requests at the domain provider.
3. Turn on **Enforce HTTPS** when GitHub offers it.

## After a domain change

Run `python scripts/sync-docs.py` and read [`docs/_generated/url-map.md`](../_generated/url-map.md) to confirm the detected canonical host.
