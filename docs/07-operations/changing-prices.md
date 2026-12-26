# Changing prices

1. Update the three cards on `index.html`.
2. Update the home FAQ answer and the matching FAQ JSON-LD.
3. Update the three cards and builder labels on `packages/index.html`.
4. Update `window.SITE.pk` prices on `packages/index.html`.
5. Update `OfferCatalog` prices in the packages JSON-LD.
6. Update `priceRange` in `ProfessionalService` JSON-LD on every HTML page.
7. Search the repository for the old figures.
8. Run `python scripts/sync-docs.py`.
9. Preview `/` and `/packages/`, then send a test plan from the builder and confirm the WhatsApp or email text shows the new price.
