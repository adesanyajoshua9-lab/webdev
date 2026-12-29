# NOVA Web App Guide

## What you built

NOVA is a responsive advertisement and shopping concept for a curated lifestyle brand. It combines an editorial homepage, product discovery, filtering, search, cart interactions, and newsletter signup.

The app uses plain HTML, CSS, and JavaScript with no build step or framework.

## Files

- `index.html` — page structure and content
- `styles.css` — layout, responsive design, colors, typography, and states
- `script.js` — filters, search, mobile menu, cart, toasts, and newsletter behavior
- `assets/` — original local SVG artwork used by the page
- `GUIDE.md` — this guide

## Run the app

Open `index.html` directly in a browser, or run a local server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Main sections

1. Announcement bar
2. Header with navigation, search, cart, and mobile menu
3. Editorial hero and primary call to action
4. Brand trust strip
5. Filterable product collection
6. Large campaign advertisement
7. Brand story
8. Newsletter signup
9. Footer

## Interactive behavior

- Product filters show All, Fashion, Tech, or Living items.
- The `+` button adds an item to the cart.
- The cart shows a live count, subtotal, and removable items.
- Search accepts `bag`, `headphones`, or `lamp` and scrolls to a match.
- The mobile menu reveals navigation on narrow screens.
- A valid newsletter email produces an on-page confirmation.
- Escape closes search or cart overlays.

## Customize

### Change text

Edit headings, descriptions, navigation labels, and footer text in `index.html`.

### Change colors

The main palette is declared at the top of `styles.css`:

```css
:root {
  --ink: #171716;
  --cream: #f4f1e9;
  --paper: #fbfaf6;
  --coral: #ff5b3d;
  --sage: #a8b6a2;
  --line: #d8d4ca;
}
```

### Add a product

Copy a `<article class="product-card">` block in `index.html`. Set:

- `data-category` to `fashion`, `tech`, or `living`
- `data-name` and `data-price` on the quick-add button
- Product title and description
- A matching image class in `styles.css`

### Replace images

The app uses original local SVG artwork in `assets/`. Update the `url(...)` values in `styles.css` to use your own optimized images.

## Production next steps

The cart and newsletter are front-end demonstrations. A real storefront should connect to:

- A commerce backend for inventory, pricing, checkout, and payment
- A newsletter provider
- Analytics and consent management
- Image CDN and accessible product alt text
- Server-side validation and security headers

## Browser support

The app supports modern Chrome, Edge, Firefox, and Safari, including responsive desktop, tablet, and mobile layouts with reduced-motion support.
