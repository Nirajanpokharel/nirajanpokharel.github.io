# Known issues

These are current facts, not a backlog commitment.

| Issue | Detail |
| --- | --- |
| README branch | Root README says publish from `main`; the local branch is `master`. |
| Missing `og.png` | FigsFlow Article JSON-LD references `og.png`. The share image on disk is `og.jpg`. |
| `llms.txt` gaps | Home and privacy policy are omitted. The case-study index is now listed. |
| Service count | Home and services hub now group all eight service URLs under four pillars. Footer service destinations are unchanged. The More list now includes Resources, Free tools, Checklists, and Blogs. |
| Guide hub | `/guides/` has no index page. |
| Twitter tags | Only `twitter:card` is set. |
| 404 metadata | No canonical; empty JSON-LD; `og:url` is `/404.html`. |
| PageSpeed keyless quota | `/tools/seoaudit/` calls PageSpeed Insights with no API key, as designed. Google’s anonymous quota can return HTTP 429 with `quota_limit_value` `0`. The page shows that error. |
| Link extractor helpers | `/tools/link-extractor/` and `/tools/on-page/` depend on the visitor’s browser and public CORS helpers. cors.dev and Corsfix worked in local checks; AllOrigins is intermittent. If every helper fails, the page shows the retrieval error. |
| SERP preview limits | `/tools/serp-preview/` uses character limits of about 60 and 160. Google also measures pixel width, so a short wide title can still truncate. |
| Keyword-intent rules | `/tools/keyword-intent/` and `/tools/query-map/` use visible keyword rules. Mixed phrases can be labelled wrongly. |
| Query mapper exports | `/tools/query-map/` needs a Query column and, for cannibalisation checks, a Page column. A Search Console export of queries only can still be grouped, but it cannot show which page received the click. |
| Open Graph preview | `/tools/og-preview/` is a planning card. Social networks crop images and may rewrite titles. |
| Redirect map | `/tools/redirect-map/` only builds a list. It does not install redirects on a server or CMS. |
| robots.txt helper | `/tools/robots-txt/` writes a draft only. It does not publish the file. |

After you fix an item, update this list and run the documentation sync.
