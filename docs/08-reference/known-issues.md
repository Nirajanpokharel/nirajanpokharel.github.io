# Known issues

These are current facts, not a backlog commitment.

| Issue | Detail |
| --- | --- |
| Domain mismatch | `CNAME` is `nirajanp.com.np`; canonicals use `nirajan.p.com.np`. |
| README branch | Root README says publish from `main`; the local branch is `master`. |
| Missing `og.png` | FigsFlow Article JSON-LD references `og.png`. The share image on disk is `og.jpg`. |
| `llms.txt` gaps | Home, case-study index, and privacy policy are omitted. |
| Service count | Home and services hub say seven services; eight service URLs exist. |
| Guide hub | `/guides/` has no index page. |
| Portrait | README mentions `portrait.webp`; the file is not in the repository. |
| Twitter tags | Only `twitter:card` is set. |
| 404 metadata | No canonical; empty JSON-LD; `og:url` is `/404.html`. |

After you fix an item, update this list and run the documentation sync.
