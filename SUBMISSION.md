# Purelane homepage — build notes

This build starts from Dawn 15.5.0 and adds five homepage sections from the supplied Purelane prototype:

1. Hero (`purelane-hero`)
2. Reviews rail (`purelane-reviews`)
3. Best-selling combos (`purelane-combos`)
4. Bundle tiers (`purelane-bundles`)
5. Product grid (`purelane-product-grid`)

## Implementation choices

The prototype treated all product data as presentation. In the theme, products, images, prices, availability and variant IDs come from Shopify. The product grid posts the selected-or-first-available variant to `/cart/add`, handles sold-out products, and deliberately has a no-image state so the section remains intact when product data is incomplete.

The hero and the product groups use section blocks and product-list settings. That keeps the marketing team in the theme editor rather than in Liquid. Review cards are editor blocks for this exercise; on a production store I would replace those with the review provider's metaobjects or API-backed data source.

I kept bundle pricing as an explicit tier setting rather than attempting to fake a discount in JavaScript. A real multi-product bundle needs Shopify Bundles, a bundle app, or a Cart Transform Function so the cart and checkout stay consistent.

## QA to run in the dev store

- Add eight seed products from `data/purelane-seed-products.csv`.
- Mark one product unavailable, leave one without media, and retain the long-title product.
- Set the product grid collection and configure every section in the theme editor.
- Check homepage at 375px, 768px and 1440px; test horizontal rails with keyboard and touch.
- Test add-to-cart, sold-out state, no-image state, the long title, focus outlines and reduced motion.
- Use the supplied `purelane-homepage.html` as the visual reference during the final CSS pass.

## AI workflow

AI was used for initial scaffolding and repetitive section structure. The review points were the important part: Shopify's data model, cart behaviour, theme-editor failure modes, accessible controls, responsive images and the fact that bundle pricing cannot be trusted when it exists only in the page layer. For repeated client work, I would formalise that into a seed-product fixture, visual comparison at target breakpoints and a release checklist.
