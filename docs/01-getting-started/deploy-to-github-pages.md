# Deploy to GitHub Pages

The live repository is `Nirajanpokharel/nirajanpokharel.github.io`. The current local branch is `master`.

## Publish from a branch

1. Push the site files to the branch GitHub Pages is set to publish.
2. In the repository, open **Settings > Pages**.
3. Choose **Deploy from a branch**.
4. Select the publishing branch and `/ (root)`.
5. Keep `.nojekyll` in the root so GitHub does not run Jekyll.

The short notes in the root README still mention `main`. Confirm the branch in GitHub Pages settings before the next publish.

## After publish

1. Open the live home page, one nested page, `/resources/`, `/tools/`, and one tool page. Hover Resources and confirm Tools, Checklists, Blogs, and Case studies appear.
2. Confirm Tag Manager loads (`GTM-ND86D336`).
3. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
4. Test a few URLs in Google’s Rich Results Test.
5. Run `python scripts/sync-docs.py` if any files changed during the release.

## Files GitHub Pages will also serve

`docs/`, `scripts/`, and other repository files are public if they are committed. Do not put secrets in this repository.
