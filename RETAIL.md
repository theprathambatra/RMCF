# RMCF retail redesign

December 2026 · Current storefront direction, superseding the original castle-first design.

The most important decision was what should fill the screen after the rail moves away. A shopper should be able to see a fabric, identify a piece and choose a size immediately. The original architecture stays available as a second route to the looks.

## What informed the design

| Store | Observation | RMCF decision |
| --- | --- | --- |
| [Miu Miu](https://www.miumiu.com/us/en.html) | Brand activations coexist with product shopping and a wishlist. | Keep the castle and the walking gallery accessible through the menu. Put saved pieces in the header. |
| [Dior](https://www.dior.com/en_us/fashion) | Campaign storytelling includes film and discovery links. | Give each campaign a focused image and a direct collection action. |
| [Self-Portrait](https://www.self-portrait.com/) | Occasion edits and quick buy sit alongside product categories. | Offer both styled edits and a product drawer with size selection. |
| [Reformation](https://www.thereformation.com/) | New arrivals surface specific products and their prices. | Show individual pieces directly below the first image, with prices visible before clicking. |
| [NET-A-PORTER](https://www.net-a-porter.com/en-us/) | Editorial stories link into shopping. | A single campaign can open a complete look, a collection or a specific product. |
| [Khaite](https://www.khaite.com/) | Navigation distinguishes runway, categories and silhouettes. | Separate the lookbook from category browsing. |
| [Zimmermann](https://www.zimmermann.com/) | Edits and wishlists provide different ways to revisit pieces. | Keep saved products available across browser reloads. |
| [Mytheresa](https://www.mytheresa.com/us/en/women) | Seasonal and designer edits are named destinations. | Pair separate editorial covers with each collection. |
| [Sézane](https://www.sezane.com/us) | Wishlist access is tied to account login. | In this preview the wishlist is local to the browser so it can be tried without an account. |

Additional storefronts reviewed for navigation and merchandising context included [Jacquemus](https://www.jacquemus.com/) and [Loewe](https://www.loewe.com/usa/en/home). These are observations from public page content, not measured conversion results or checkout audits.

## Implementation and handoff

- The opening rack remains skippable. Campaigns use manual controls and touch swipes so a product stays visible while someone considers it.
- Campaign details, category filters, search, product information and wishlist logic live in boutique.js. The existing cart and look composition data live in app.js. Product indices must remain stable while stored bags and wishlists refer to them.
- The campaign, studio and isolated images are generated concept assets. They vary in trims, proportions and styling. Replace them with approved photos of the same stock keeping units before selling. Verify pricing, sizes, materials and descriptions.
- This is a static storefront preview. It has no stock service, payment collection, order placement or cross-device accounts. Verify those integrations and review store policies before accepting orders.
