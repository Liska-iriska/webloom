# WEBLOOM

Багатосторінковий сайт вигаданої студії нутриціології. React 19 + TypeScript + Vite + React Router + CSS Modules.

## Запуск
```
npm install
npm run dev
```

## public/
```
public/logo.svg
public/sprite.svg
public/images/*.webp
```
У коді: `/logo.svg`, `/sprite.svg#icon-…`, `/images/….webp`.

## Структура
```
src/
  index.css            normalize + спільні класи (btn, pill, glass, reveal, label, headline…)
  components/
    App, Layout        Header + Faq + Footer спільні для "/" і "/products"
    Header, Faq, Footer, Modal, ScrollManager
    Hero, Intro, Cards, Gauge, Metric, Photo, Tools, Reviews        (головна)
    ProductsHero, ProductsIntro, ProductsFavourites,
    ProductsGallery, Catalog, ProductCard                           (/products)
  pages/               HomePage, ProductsPage
  hooks/               useReveal, useInView, useCountUp, useParallax, useScrolled, useMediaQuery
  context/             ModalContext (openModal з будь-якого місця)
  data/                products.ts, faq.ts
```

## Куди переїхав js/main.js і js/products.js
| Було | Стало |
| --- | --- |
| header: glass після скролу, burger, Escape | `Header` + `useScrolled` |
| smooth anchor scroll (#about, #top) | `ScrollManager` |
| модалка `[data-modal]` | `Modal`, `ModalProvider`, `useModal()` |
| FAQ акордеон | `Faq` (state `openIndex`) |
| reveal on scroll | `useReveal` |
| gauge + counters | `Gauge`, `Metric`, `useInView`, `useCountUp` |
| hero parallax | `useParallax` (`Hero`, `ProductsHero`) |
| фільтри, сортування, 1–4 в ряд, Show More | `Catalog` + `data/products.ts` |
