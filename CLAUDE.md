# Sneakers

A small shoe shop: a Frontend Mentor challenge (the product page), grown into a full-stack shop. The rules in the parent folder's `CLAUDE.md` apply. This file adds what is specific to this app and wins where the two differ.

- **Design:** the Figma file in the parent's `designs/product-page` draws the product page, the cart, the large view and the drawer. The other pages follow it. Never copy it into this repository. Its tokens are in `src/app-config/site.css`: `type-*` for text, which also handles Arabic
- **A new shoe** needs `src/lib/constants/site.ts`, a row in `sneakers.products`, its words in both `site.json` files, and four pictures in `public/shoes` with their `-thumb` copies
- **The cart** is `useCart`, kept in the browser and shared between tabs. `cleaned` guards what comes out of storage
- **Orders** are stored only by `sneakers.place_order`, at the database's prices, by an id made in the browser. A guest's are claimed when they sign in
- **People:** no pictures of women on this site, by the owner's wish
- **Database:** the `sneakers` schema of the shared `portfolio` project. Migrations go through that project's own history, with names starting `sneakers_`
