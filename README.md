# BloomCart

BloomCart is a premium single-page flower and gift storefront built with React and Tailwind CSS. It showcases a refined editorial shopping experience with curated floral imagery, product discovery, and interactive cart/wishlist functionality (frontend-only).

## Overview

This project was developed as a first week internship submission piece. The focus is on:

- premium UI/UX and brand consistency
- responsive, mobile-first layout
- real client-side e-commerce interactions
- clean, readable React component architecture

## Main Features

- **Editorial homepage**: sticky navigation, hero, category discovery, featured collection, promotional banner, benefits, newsletter, and footer
- **Product catalog (local data)**: 8 curated products with image, category, price, rating, and description
- **Real-time search**: case-insensitive search across product name, category, and description (desktop + mobile)
- **Category filtering**: filter by `All`, `Roses`, `Tulips`, `Bouquets`, `Indoor Plants`, `Gift Sets`, or `Seasonal Flowers`; works together with search
- **Shopping bag drawer**: add items, increase/decrease quantity, remove items, clear bag, derived item subtotals and subtotal, empty-state UI
- **Wishlist**: toggle save/remove per product with synced visual state
- **Persistence**: cart and wishlist saved to `localStorage` and restored on reload (with safe JSON parsing/fallback)
- **Feedback UI**: non-blocking toast messages for cart/wishlist actions
- **Accessibility-minded UI**: semantic sections, labeled controls, keyboard-operable drawer (Escape/close/focus handling), focus-visible styles

## Technologies Used

- [React 19](https://react.dev/) (functional components + hooks)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [Lucide React](https://lucide.dev/) (icons)
- JavaScript (ES modules)
- ESLint

## Installation

### Prerequisites

- Node.js 18+ 
- npm

### Setup

```bash
npm install
```

### Run locally

```bash
npm run dev
```


### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
bloomcart/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                  # (reserved for local assets)
│   ├── components/
│   │   ├── home/
│   │   │   ├── Benefits.jsx
│   │   │   ├── CategorySection.jsx
│   │   │   ├── FeaturedProducts.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Newsletter.jsx
│   │   │   └── PromoBanner.jsx
│   │   ├── layout/
│   │   │   ├── CartDrawer.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   └── ui/
│   │       ├── ProductCard.jsx
│   │       └── SectionHeading.jsx
│   ├── data/
│   │   └── products.js          # Local product/category data
│   ├── hooks/
│   │   └── useLocalStorage.js   # Persistent state hook (safe parse/fallback)
│   ├── App.jsx                  # App composition + shared state
│   ├── index.css                # Tailwind import + theme tokens + base styles
│   └── main.jsx                 # React entry point
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Screenshots


- **Home / Hero**
  - `![Hero section](./docs/screenshots/hero.png)`
- **Product Collection (search + filters)**
  - `![Collection](./docs/screenshots/collection.png)`
- **Shopping Bag Drawer**
  - `![Cart drawer](./docs/screenshots/cart-drawer.png)`
- **Mobile View**
  - `![Mobile view](./docs/screenshots/mobile.png)`


## Notes

- Brand palette: forest `#243E32`, sage `#A8B5A0`, ivory `#F8F5EF`, blush `#E9C8C4`, ink `#252923`, muted `#77776F`.
- Typography: Playfair Display (headings) + Inter (UI/body). 
- Lint script uses ESLint cache (`--cache`) for practical repeat runs in this project.
