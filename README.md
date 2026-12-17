# Adoure Fragnance

**Where Every Scent Tells a Story.** A responsive, multi-page fragrance boutique demo built with HTML, CSS and vanilla JavaScript.

## Run locally

No build step or package installation is required. From the project directory, start a local static server:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). You can also open `index.html` directly, but a local server provides the most consistent browser storage and navigation behavior.

## What's included

- Original responsive storefront pages for collections, product details, wishlist, cart, checkout and brand information.
- Twenty original fictional demo fragrances in `js/products.js`. Prices, ratings, reviews, stock, customer quotes and policies are sample data.
- Browser-persisted cart, wishlist, checkout draft and demo order confirmation using `localStorage`.
- Client-side search and filters for category, price, fragrance family, stock and sort order.
- Rule-based Adoure AI helper; it reads only the local demo catalogue and does not call an AI service.
- Product structured data, accessible controls, responsive layouts and basic form validation.

## Important demo limitations

This project has no backend, user accounts, live inventory, real order processing, email delivery or payment integration. Checkout only stores a local demo confirmation; do not enter sensitive personal or payment information. The online payment choice is a non-functional placeholder. Product photography and web fonts are loaded from external image/font providers and require an internet connection.

## Project structure

```text
/
├── index.html, shop.html, ...     # Standalone page shells
├── css/                           # Site, responsive and chat styles
├── js/                            # Demo catalogue and storefront behavior
└── assets/                        # Brand icon and static asset folders
```
