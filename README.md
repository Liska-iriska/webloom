# WEBLOOM 🌿

Responsive multi-page website for a fictional nutrition and wellness studio.
Built with semantic HTML, CSS and vanilla JavaScript, no frameworks.

## Pages
- **Home** (`index.html`): hero, services, tools, reviews, FAQ, contact CTA
- **Products** (`products/index.html`): featured items, gallery, catalog with category filters, sorting and a 1–4 columns-per-row switch

## Run locally
Open `index.html` in a browser, preferably with Live Server in VS Code.

## Project structure
```
index.html              home page
products/index.html     products page
css/style.css           shared styles
css/products.css        products page styles (scoped to .page-products)
js/main.js              scroll, modals, FAQ accordion, reveal animations
js/products.js          catalog filters, sorting, grid view switch
assets/logo.svg         logo (white)
assets/images/*.png     images
```

## Features
- Responsive layout: desktop (designed at 1920px), tablet (≤1024px), mobile (≤768px)
- Fluid typography and spacing
- Accessible FAQ accordion, modals, filters and sort dropdown (ARIA)
- Scroll reveal animations and header that changes on scroll
- Buttons without a target page open a modal

## Behavior
- Home / logo: top of the home page. Products / View Products: products page
- Sign In, Contact Us, Show More: modal window
- Catalog: filter by category, sort by price or name, switch columns per row (3/4 on desktop, 2/3 on tablet, 1/2 on mobile)

## Fonts
Epilogue (headings) and Inter (body) from Google Fonts. To change them, edit the font variables in `css/style.css` and the `<link>` in `<head>`.

## Tech
HTML5 · CSS3 (Grid, Flexbox, custom properties) · JavaScript (ES6)