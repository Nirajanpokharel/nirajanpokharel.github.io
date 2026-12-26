# Nirajan Pokharel: website

A static website in plain HTML, CSS and JavaScript. There is nothing to install or build. All internal links are relative, so it works on a custom domain and on a GitHub project address such as `username.github.io/nirajan-website/`.

Full project documentation, including architecture, pages, SEO, and the automatic sync, is in [`docs/README.md`](docs/README.md).

**Project documentation** lives in [`docs/README.md`](docs/README.md) (architecture, pages, SEO, operations). After site changes, run `python scripts/sync-docs.py` to refresh generated inventories under `docs/_generated/`.

## Put it live on GitHub Pages

1. Sign in to GitHub and create a **public** repository, for example `nirajan-website`.
2. Choose **Add file > Upload files** and drag in everything inside this folder, including the `assets` folder. Commit.
3. Check that `.nojekyll` was uploaded. Some computers hide files that start with a dot. The site works without it, but it speeds up publishing.
4. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
5. GitHub shows the address when it is ready.

## Use your own domain

Every canonical link, the sitemap and the structured data point to `https://nirajanp.com.np/`. In **Settings > Pages**, enter that name under **Custom domain**, then add the DNS record GitHub asks for at your domain provider. Turn on **Enforce HTTPS** once it is offered.

If you use a different address, replace `https://nirajanp.com.np/` in all `.html` files, `sitemap.xml`, `robots.txt` and `llms.txt` before you publish. Otherwise Google is told the real page is somewhere else.

## After it is live

1. Add the site to Google Search Console and Bing Webmaster Tools, and submit `sitemap.xml`.
2. Test a few pages in Google's Rich Results Test.
3. Update the figures in the FigsFlow case study when they change, and only publish client numbers you have permission to share.

## Where things are

| What | Where |
| --- | --- |
| Home page | `index.html` |
| Service pages | `services/` |
| Packages and plan builder | `packages/index.html`, `assets/builder.js` |
| Resources hub | `resources/` |
| Case studies | `case-studies/` |
| Guides | `guides/` |
| Blogs | `blogs/` |
| Checklists | `checklists/` |
| Free tools | `tools/` and the matching scripts in `assets/` |
| Colours, type and components | `assets/site.css` (the brand colours are at the top) |
| Home page sections and motion | `assets/home.css`, `assets/home.js` |
| Pictures | `assets/img/` |
| Portrait | `assets/img/portrait.webp` and `assets/img/portrait-640.webp` |
| Favicon | `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png` |
| Picture shown when a link is shared | `og.jpg` (1200 x 630) |
| Google Tag Manager | Container `GTM-ND86D336` in the `<head>` and after `<body>` on every HTML page |

Prices appear in the home page, the packages page and the script and structured data on the packages page. Change them in all of these places.

## Portrait and favicon

The About page hero and the home `#about` section use Nirajan’s portrait (`assets/img/portrait.webp`, with a 640-wide variant). The browser icon is cropped from the same photograph: `favicon.ico` (16, 32 and 48), plus `favicon-32x32.png` and `apple-touch-icon.png`. Every HTML page links those files with a relative path that matches the page depth.

## Credits

Fonts: Cormorant Garamond and Manrope, both under the SIL Open Font License (`assets/fonts/`). The mountain and instrument pictures were made with AI and graded to the brand palette. The portrait is a photograph of Nirajan Pokharel.
