# WEBLOOM

A multi-page website for a fictional nutrition studio built with React 19, TypeScript, Vite, React Router, and CSS Modules.

## Getting Started
```bash
npm install
npm run dev
```

## `public/`
```
public/logo.svg
public/sprite.svg
public/images/*.webp
public/llms.txt
```
Referenced in code as: `/logo.svg`, `/sprite.svg#icon-…`, `/images/….webp`.

## Project Structure
```
src/
  index.css            normalize + shared utility classes (btn, pill, glass, reveal, label, headline…)
  components/
    App, Layout        Header + Faq + Footer shared between "/" and "/products"
    Header, Faq, Footer, Modal, ScrollManager
    Hero, Intro, Cards, Gauge, Metric, Photo, Tools, Reviews        (Home page)
    ProductsHero, ProductsIntro, ProductsFavourites,
    ProductsGallery, Catalog, ProductCard                           (/products)
  pages/               HomePage, ProductsPage
  hooks/               useReveal, useInView, useCountUp, useParallax, useScrolled, useMediaQuery
  context/             ModalContext (openModal from anywhere)
  data/                products.ts, faq.ts
```

## Where `js/main.js` and `js/products.js` Moved
| Before | After |
| --- | --- |
| header: glass on scroll, burger menu, Escape | `Header` + `useScrolled` |
| smooth anchor scroll (`#about`, `#top`) | `ScrollManager` |
| modal `[data-modal]` | `Modal`, `ModalProvider`, `useModal()` |
| FAQ accordion | `Faq` (`openIndex` state) |
| reveal on scroll | `useReveal` |
| gauge + counters | `Gauge`, `Metric`, `useInView`, `useCountUp` |
| hero parallax | `useParallax` (`Hero`, `ProductsHero`) |
| filters, sorting, 1–4 per row, Show More | `Catalog` + `data/products.ts` |