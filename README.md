# BHAGYA – Nature-Friendly Tableware

**Real-World Client Website | Responsive Product Catalogue & B2B Enquiry Platform**

**Developer:** Shreyash Chintalwar  
**Live Website:** [https://bhagya-tableware.vercel.app/](https://bhagya-tableware.vercel.app/)  
**Repository:** [https://github.com/chshreyash32/bhagya-tableware](https://github.com/chshreyash32/bhagya-tableware)

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.11-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.15-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-6.28.0-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://bhagya-tableware.vercel.app/)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Business Problem](#2-business-problem)
3. [Proposed Solution](#3-proposed-solution)
4. [Key Features](#4-key-features)
5. [Technology Stack](#5-technology-stack)
6. [System Architecture](#6-system-architecture)
7. [Project Structure](#7-project-structure)
8. [Application Workflow](#8-application-workflow)
9. [My Contributions](#9-my-contributions)
10. [Technical Challenges and Solutions](#10-technical-challenges-and-solutions)
11. [Website Screenshots](#11-website-screenshots)
12. [Installation and Local Development](#12-installation-and-local-development)
13. [Performance and Quality](#13-performance-and-quality)
14. [Skills Demonstrated](#14-skills-demonstrated)
15. [Project Outcomes and Learning](#15-project-outcomes-and-learning)
16. [Developer Information](#16-developer-information)
17. [Ownership and Usage](#17-ownership-and-usage)

---

## 1. Project Overview

**BHAGYA – Nature-Friendly Tableware** is a real-world production web application built for a manufacturer, wholesaler, and bulk supplier of traditional biodegradable Indian natural leaf products (*Vistaraku*, buff plates, sitting plates, leaf cups, bowls, and raw forest leaves) based in Nizamabad, Telangana, India.

From an engineering perspective, the project translates B2B wholesale catalogue requirements into a fast, maintainable, single-page React + TypeScript application. Rather than using a heavy e-commerce checkout stack where pricing varies by volume and seasonality, the platform focuses on structured product discovery, clear specification presentation, and frictionless product-specific enquiries via WhatsApp and direct phone calls. Because the majority of regional distributors, caterers, and event buyers browse on smartphones, the entire UI was engineered with a **mobile-first responsive layout**.

---

## 2. Business Problem

The client needed a credible digital storefront capable of representing their full manufacturing and wholesale catalogue while supporting practical B2B customer workflows:

- **Organized Digital Catalogue:** Presenting 23 distinct leaf products spanning finished tableware and bulk raw materials across multiple sizes (`4"` to `18"`, `Per KG`, `Round Cut`, `Standard Bundle`) and crafting methods (`Pressed`, `Pulla Kuttu`, `Machine Stitching`, `Hand-Stitched`, `Natural Raw`).
- **Multi-Category & Size Discovery:** Enabling buyers to quickly locate specific plate diameters, stitching types, or regional terms (such as *Vistaraku* and *Pulla Kuttu*) without digging through static PDFs or scattered messages.
- **Streamlined Bulk & Wholesale Enquiries:** Providing an enquiry-first B2B flow (without exposing static retail prices) that pre-fills exact product and size details so the client receives structured WhatsApp leads.
- **Consistent Mobile Experience:** Ensuring touch-friendly navigation, fast-loading product imagery, and readable specifications on compact mobile screens.
- **Brand Credibility & Storytelling:** Communicating the brand's heritage, hygienic packaging, raw-material B2B supply capabilities, and the role of rural and tribal women artisans in production.

---

## 3. Proposed Solution

I designed and implemented a static-hosted **React + TypeScript + Tailwind CSS** Single Page Application (SPA) with:

- **Strongly Typed Catalogue Data:** Centralized product (`src/data/products.ts`) and category (`src/data/categories.ts`) schemas driving all grids, detail pages, search results, and category counts from a single source of truth.
- **Intuitive Navigation & Discovery:** A sticky desktop header with collapsible search, a mobile slide-out drawer with category counts, a fixed 4-tab mobile bottom navigation bar, horizontal category filter chips, and an instant client-side search engine supporting size numbers and regional aliases.
- **Detailed Product Views & Interactive Lightbox:** Dedicated product detail pages (`/products/:productId`) featuring specification badges, key highlights, conditional size selectors, related-product recommendations, and a fullscreen zoom lightbox (`ImageModal`).
- **Context-Aware WhatsApp Integration:** A centralized URL builder (`buildWhatsAppLink`) and an interactive WhatsApp enquiry form on the Contact page that automatically encode product names, selected sizes, and buyer details into ready-to-send `wa.me` messages.

---

## 4. Key Features

Every feature listed below is implemented directly in the repository:

- **Mobile-First Responsive Design:** Adaptive grid layouts (`grid-cols-2` on mobile up to `lg:grid-cols-4` on desktop), responsive typography, mobile safe-area bottom spacing (`.pb-safe`), slide-out mobile drawer (`Header.tsx`), and fixed mobile bottom bar (`MobileNavigation.tsx`).
- **Dynamic Product Catalogue:** 23 products organized across 5 categories (`Brown Board Plates`: 7, `White Board Plates`: 4, `Sitting Plates`: 7, `Cups & Bowls`: 1 consolidated multi-size product, `Raw Leaf`: 4), rendered dynamically across Home featured cards, All Products, and category routes.
- **Category-Based Product Navigation:** Scrollable horizontal category chips (`CategoryNavigation.tsx`) with circular product thumbnails, active route highlighting, and per-category item counts.
- **Real-Time Client-Side Search:** Instant dropdown search (`SearchBar.tsx`) matching against product names, categories, specifications, descriptions, stitching types, sizes, `availableSizes`, numeric size tokens (`12`, `14`, `16`), regional/domain aliases (`vistaraku`, `leaf`, `plate`), and clickable popular search chips.
- **Individual Product Detail Pages:** Dynamic routes (`/products/:productId`) with breadcrumb navigation, size/craft/material badges, conditional raw-leaf availability notices, feature checklists, related products (`More in <Category>`), and backward-compatible resolution for legacy Cup & Bowl IDs (`4-inch-small-cups`, `6-inch-big-cups`, `6-inch-big-bowl`).
- **Interactive Size Selection:** Conditional size selector on multi-size products (`Natural Leaf Cups & Bowls – All Sizes`: `4 Inch Small Cups`, `6 Inch Big Cups`, `6 Inch Big Bowl`) that updates the displayed unit badge and injects the chosen size into the WhatsApp enquiry message.
- **Dynamic Product Image Mapping & Lightbox Zoom:** Structured `image`, `thumbnail`, and `gallery` arrays per product with `object-contain` framing, click-to-zoom fullscreen modal (`ImageModal.tsx`) with keyboard support (`Escape`, `ArrowLeft`, `ArrowRight`), and automatic hiding of gallery arrows, thumbnails, and slide counters when a product has only one image.
- **Product-Specific WhatsApp & Phone Enquiry Integration:** Contextual `wa.me` enquiry links generated via `buildWhatsAppLink(productName?, selectedSize?)`, a route-aware floating WhatsApp CTA (`FloatingWhatsApp.tsx`, hidden on `/contact`), `tel:` call links, and a structured enquiry form (`Contact.tsx`).
- **Reusable UI Component Library:** Modular, typed components including `ProductCard`, `ProductGrid`, `SearchBar`, `CategoryNavigation`, `ImageModal`, `WhatsAppButton`, `Header`, `Footer`, `MobileNavigation`, and `FloatingWhatsApp`.
- **SEO-Friendly Structure & Code Splitting:** Route-level `<title>`, `<meta name="description">`, Open Graph tags, and `<link rel="canonical">` updates (`RouteMetaManager` in `App.tsx`), dynamic `Product` JSON-LD injection (`ProductDetails.tsx`), `LocalBusiness` JSON-LD (`index.html`), `sitemap.xml`, `robots.txt`, and `React.lazy` + `Suspense` route code splitting.
- **About Us & Women Empowerment Pages:** Dedicated storytelling pages covering brand heritage, B2B raw material supply (`/about`), and artisan craftsmanship stages (`/women-empowerment`).
- **Vercel SPA Deployment:** Configured via `vercel.json` URL rewrites and a custom `NotFound` (`404`) fallback page.

---

## 5. Technology Stack

| Technology | Purpose | Implementation within the Project |
|---|---|---|
| **React (`18.3.1`)** | Component-based UI library | Powers all pages, layout shells, interactive modals, search dropdowns, and state management (`useState`, `useMemo`, `useEffect`). |
| **TypeScript (`5.6.3`)** | Static type checking | Strict mode (`"strict": true` in `tsconfig.json`) with typed `Product`, `Category`, and component prop interfaces; verified via `tsc --noEmit`. |
| **Vite (`5.4.11`)** | Frontend build tool & dev server | Fast HMR development server (`vite.config.ts`) and Rollup-based production bundling with per-route code-split chunks. |
| **Tailwind CSS (`3.4.15`)** | Utility-first styling framework | Custom brand palette (`forest`, `leaf`, `cream`, `beige`, `earth`), custom shadows, and `Poppins` / `Inter` font families in `tailwind.config.js`. |
| **React Router DOM (`6.28.0`)** | Client-side SPA routing | Nested category routes, dynamic `/products/:productId` routes, legacy route redirects, and `404` catch-all handling in `src/App.tsx`. |
| **Lucide React (`0.460.0`)** | Crisp SVG icon system | Consistent, lightweight UI icons across navigation, cards, badges, lightboxes, and action buttons. |
| **Sharp (`0.33.5`)** | Build-time image optimization | Node.js script (`scripts/optimize-images.mjs`) converting source photos into EXIF-corrected WebP full (`1200px`) and thumbnail (`600px`) assets. |
| **PostCSS (`8.4.49`) & Autoprefixer (`10.4.20`)** | CSS post-processing | Processes Tailwind CSS directives and adds cross-browser vendor prefixes via `postcss.config.js`. |
| **Git & GitHub** | Version control | Tracks iterative feature updates, client feedback refinements, and asset updates. |
| **Vercel** | Static SPA hosting & deployment | Configured with `vercel.json` catch-all rewrite to `/index.html` for clean client-side route refreshes. |

---

## 6. System Architecture

The application is built as a **client-side static Single Page Application (SPA)** with zero external backend, database, or server API dependencies—maximizing reliability and keeping hosting overhead minimal.

```mermaid
flowchart TB
    User["User Browser (Mobile / Desktop)"] --> Vercel["Vercel Static Hosting (vercel.json SPA Rewrite)"]
    Vercel --> AppShell["App.tsx (BrowserRouter, Suspense, RouteMetaManager)"]

    AppShell --> Layout["Persistent Shell: Header, MobileNavigation, Footer, FloatingWhatsApp"]
    AppShell --> Pages["Lazy-Loaded Pages: Home, Products, ProductDetails, About, WomenEmpowerment, Contact, NotFound"]

    Pages --> UIComponents["Reusable Components: ProductGrid, ProductCard, CategoryNavigation, SearchBar, ImageModal, WhatsAppButton"]

    UIComponents --> DataLayer["Typed Data Layer: products.ts (23 items), categories.ts (5 categories)"]
    UIComponents --> Assets["Static Optimized Assets: public/leaf-opt/*.webp"]

    DataLayer --> SearchEngine["Client-Side Search & Category Filtering"]
    DataLayer --> WhatsAppBuilder["buildWhatsAppLink() URL Encoder"]

    WhatsAppBuilder --> External["External Channels: WhatsApp (wa.me) & Direct Phone (tel:)"]
```

---

## 7. Project Structure

```text
bhagya/
├── docs/
│   └── screenshots/          # Verified desktop & mobile screenshots for documentation
├── leaf/                     # Original client-supplied source photographs & brand assets
├── public/
│   ├── favicon.png           # Brand favicon generated from transparent logo
│   ├── leaf/                 # Copied original assets served statically
│   ├── leaf-opt/             # WebP full-size (max 1200px) & thumbnail (max 600px) assets
│   ├── robots.txt            # Crawler directives & sitemap reference
│   └── sitemap.xml           # Static URL index for all categories & product pages
├── scripts/
│   ├── optimize-images.mjs   # Sharp pipeline for WebP optimization & favicon generation
│   └── verify-assets.mjs     # Static audit script checking referenced asset paths & copy rules
├── src/
│   ├── components/           # Reusable UI building blocks (Header, ProductCard, SearchBar, ImageModal, etc.)
│   ├── data/
│   │   ├── categories.ts     # Typed metadata & item counts for 5 product categories
│   │   ├── imageManifest.ts  # Legacy asset audit inventory mapping source files to sections
│   │   └── products.ts       # Typed catalogue (23 products) & buildWhatsAppLink helper
│   ├── pages/                # Route-level views (Home, Products, ProductDetails, About, WomenEmpowerment, Contact, NotFound)
│   ├── App.tsx               # Router, lazy loading, redirects, and dynamic SEO RouteMetaManager
│   ├── index.css             # Tailwind entry, accessible focus rings, scrollbar & reduced-motion utilities
│   ├── main.tsx              # React root mount
│   └── vite-env.d.ts         # Vite client type declarations
├── index.html                # Document shell, Google Fonts, OG tags & LocalBusiness JSON-LD
├── package.json              # Dependencies and build/dev/optimization scripts
├── postcss.config.js         # PostCSS + Tailwind + Autoprefixer configuration
├── tailwind.config.js        # Brand color palette, fonts, and custom elevation shadows
├── tsconfig.json             # Strict TypeScript compiler configuration
├── vercel.json               # SPA catch-all rewrite rules for Vercel
└── vite.config.ts            # Vite bundler, path alias (@/*), and dev server config
```

---

## 8. Application Workflow

The customer journey is structured to move buyers from catalogue discovery to a contextual wholesale enquiry in a few taps:

```mermaid
flowchart LR
    A["Website Visit (Home / Shared Link)"] --> B{"Discovery Method"}
    B -->|"Browse Featured / All Products"| C["Category Chips (5 Categories)"]
    B -->|"Keyword / Size / Alias"| D["Real-Time SearchBar"]
    C --> E["Filtered Product Grid"]
    D --> E
    E -->|"Select Product Card"| F["Product Detail Page (/products/:id)"]
    F -->|"Click Image / Zoom"| G["Fullscreen ImageModal Lightbox"]
    F --> H{"Has Multiple Sizes?"}
    H -->|"Yes (e.g., Cups & Bowls)"| I["Select Size Variant (4&quot; / 6&quot; Cup / 6&quot; Bowl)"]
    H -->|"No (Single Size Product)"| J["Direct Enquiry Action"]
    I --> J
    J -->|"Enquire on WhatsApp"| K["Pre-Filled wa.me Message (Product + Selected Size)"]
    J -->|"Call Now"| L["Direct tel: Dialer"]
```

---

## 9. My Contributions

As the sole developer responsible for building and maintaining this client website, my contributions included:

- **Requirement Translation:** Converted the client's offline product list, stitching classifications (*Pulla Kuttu*, *Machine Stitching*, *Pressed*), and B2B wholesale enquiry workflow into a structured digital catalogue.
- **Responsive UI Implementation:** Built all pages and reusable components using React, TypeScript, and Tailwind CSS with a mobile-first layout, sticky header, mobile drawer, and bottom navigation bar.
- **Catalogue Data Architecture:** Modeled `Product` and `Category` TypeScript interfaces in `src/data/` so product grids, category counts, search results, JSON-LD metadata, and WhatsApp links stay synchronized.
- **Contextual Enquiry Engineering:** Implemented `buildWhatsAppLink()` and the interactive Contact enquiry form so every WhatsApp trigger pre-populates relevant product and size details.
- **Asset Pipeline & Image Management:** Built `scripts/optimize-images.mjs` using `sharp` to convert high-resolution DSLR and studio photographs into lightweight WebP assets (`1200px` full / `600px` thumbnails) and managed iterative image replacements cleanly without breaking existing routes.
- **Iterative Client Revisions:** Handled multiple rounds of client feedback—including consolidating separate cup/bowl listings into a unified multi-size product while preserving legacy URLs, simplifying category filters, and swapping in updated product photography.
- **Verification & Deployment:** Maintained version history via Git and GitHub, configured SPA routing on Vercel (`vercel.json`), wrote `scripts/verify-assets.mjs` for pre-build asset validation, and verified TypeScript compilation and Vite production builds.

---

## 10. Technical Challenges and Solutions

### 1. Multi-Size Product Consolidation Without Breaking Shared Links
- **Problem:** The client initially had separate listings for `4 Inch Small Cups`, `6 Inch Big Cups`, and `6 Inch Big Bowl`, which later needed to be consolidated into a single multi-size product (`Natural Leaf Cups & Bowls – All Sizes`) without breaking previously shared links or sitemap references.
- **Technical Approach:** Added an optional `availableSizes?: string[]` field to the `Product` interface and implemented backward-compatible ID resolution in `ProductDetails.tsx` and `App.tsx`.
- **Implementation:** Navigating to `/products/4-inch-small-cups`, `/products/6-inch-big-cups`, or `/products/6-inch-big-bowl` resolves to `natural-leaf-cups-and-bowls-all-sizes`, pre-selects the matching size variant in state, and updates the RouteMetaManager metadata accordingly.
- **Outcome:** Clean catalogue presentation with zero broken links for returning buyers.

### 2. Heterogeneous Product Photography & Whitespace Consistency
- **Problem:** Source photographs supplied by the client varied widely in resolution (from web images up to `6048×4032` DSLR photos), file formats (`.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`), EXIF orientation, and asymmetric outer white margins—causing inconsistent framing inside uniform product cards.
- **Technical Approach:** Standardized rendering around `object-contain` containers (`aspect-[4/3] sm:aspect-square`) paired with a `sharp` optimization pipeline that normalizes EXIF orientation, trims excessive outer white margins while keeping ~5% uniform padding, and outputs `1200px` full and `600px` thumbnail WebP files.
- **Implementation:** Implemented `scripts/optimize-images.mjs` and processed newly supplied product images into `public/leaf-opt/` while retaining original assets in `leaf/` and `public/leaf/`.
- **Outcome:** Consistent card alignment across mobile and desktop viewports with zero stretching or subject cropping.

### 3. Instant Product Discovery Across Regional Terminology Without a Backend
- **Problem:** Buyers search using mixed inputs—exact sizes (`14`), dimensions (`14 Inch`), stitching methods (`Pulla Kuttu`), or Telugu/regional terms (`Vistaraku`, `Vistarakulu`)—and the static SPA needed instant results without server-side search APIs.
- **Technical Approach:** Built a memoized client-side filter in `SearchBar.tsx` combining substring matching, numeric token extraction, `availableSizes` inspection, and domain alias mapping.
- **Implementation:** `useMemo` evaluates queries against `name`, `categoryName`, `specification`, `description`, `stitchingType`, `size`, `availableSizes`, numeric digits, and regional keywords (`vist`, `leaf`, `plate`), paired with one-tap popular search chips.
- **Outcome:** Immediate search feedback across all 23 products on both desktop header and mobile drawer.

### 4. Single-Image vs. Multi-Image Gallery Controls
- **Problem:** Some products include multiple angles (e.g., front and underside backing views), while others have a single studio photograph. Showing gallery arrows, thumbnails, or slide counters on single-image products creates unnecessary visual clutter.
- **Technical Approach:** Conditionally render navigation controls based on `galleryImages.length > 1` in `ProductDetails.tsx` and `items.length > 1` in `ImageModal.tsx`.
- **Implementation:** Single-image products display a clean framed photo with fullscreen zoom support while hiding prev/next arrows, thumbnail strips, and the `1 / 1` modal counter.
- **Outcome:** Cleaner mobile and desktop detail views without sacrificing zoom capability.

### 5. Client-Side Routing & Dynamic SEO Metadata on Static Hosting
- **Problem:** Hosting a React Router SPA on static infrastructure causes `404` responses on direct deep-link refreshes (e.g., `/products/sitting-plates`) and requires route-specific titles and canonical tags.
- **Technical Approach:** Configured Vercel URL rewrites in `vercel.json` and implemented `RouteMetaManager` in `App.tsx` alongside per-product Schema.org JSON-LD in `ProductDetails.tsx`.
- **Implementation:** All non-file routes rewrite to `/index.html`, while `RouteMetaManager` updates `document.title`, `meta[name="description"]`, `og:title`, `og:description`, `og:url`, and `<link rel="canonical">` on every route change.
- **Outcome:** Deep links refresh reliably and each category and product route exposes accurate metadata.

---

## 11. Website Screenshots

All screenshots below were captured directly from the production build (`vite build` + `vite preview`) across desktop (`1440×900`) and mobile (`390×844`) viewports.

### Desktop Homepage
![Desktop Homepage](./docs/screenshots/desktop-home.png)

### Mobile Homepage
<p align="left">
  <img src="./docs/screenshots/mobile-home.png" alt="Mobile Homepage" width="320" />
</p>

### Product Catalogue (`All Products`)
![Product Catalogue](./docs/screenshots/desktop-catalogue.png)

### Product Detail Page (Desktop)
![Desktop Product Detail Page](./docs/screenshots/desktop-product-detail.png)

### Product Detail Page (Mobile)
<p align="left">
  <img src="./docs/screenshots/mobile-product-detail.png" alt="Mobile Product Detail Page" width="320" />
</p>

### About Us Page
![About Us Page](./docs/screenshots/desktop-about.png)

### Women Empowerment Page
![Women Empowerment Page](./docs/screenshots/desktop-women-empowerment.png)

---

## 12. Installation and Local Development

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### 1. Clone the Repository
```bash
git clone https://github.com/chshreyash32/bhagya-tableware.git
cd bhagya-tableware
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
The Vite development server runs at `http://localhost:5173` (configured with `host: true` in `vite.config.ts` for local mobile device testing on the same network).

### 4. Create a Production Build
```bash
npm run build
```
Runs `tsc --noEmit && vite build` to verify TypeScript types and output production bundles into `dist/`.

### 5. Preview the Production Build Locally
```bash
npm run preview
```

### Optional Asset Scripts
- **Optimize source images in `leaf/` into `public/leaf-opt/` WebP assets:**
  ```bash
  npm run optimize-images
  ```
- **Verify all asset paths referenced in `src/` exist in `public/`:**
  ```bash
  node scripts/verify-assets.mjs
  ```

---

## 13. Performance and Quality

The following engineering practices are implemented and verified in the codebase:

- **Route-Based Code Splitting:** Secondary pages (`Products`, `ProductDetails`, `About`, `WomenEmpowerment`, `Contact`, `NotFound`) are loaded via `React.lazy` and `Suspense` in `src/App.tsx`, keeping the initial landing bundle lean (production `vite build` generates separate JS chunks per page).
- **Image Optimization & Loading Hints:** Product photographs are served as WebP files (`1200px` detail images and `600px` card thumbnails) with `loading="lazy"` and `decoding="async"` on below-the-fold cards, while the primary hero logo uses `fetchPriority="high"` and `<link rel="preload">` in `index.html`.
- **Accessibility:** Includes a keyboard-accessible skip link (`Skip to main content`), explicit `aria-label` attributes on icon buttons, `role="dialog"` + `aria-modal="true"` + `Escape` key handling on drawers and lightboxes, visible `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` support in `src/index.css`.
- **SEO Foundations:** Semantic headings, per-route `<title>` / Open Graph / canonical tags (`RouteMetaManager`), `LocalBusiness` and `Product` JSON-LD structured data, `public/sitemap.xml`, and `public/robots.txt`.
- **Type Safety & Build Reliability:** Enforced `"strict": true` TypeScript compilation (`tsc --noEmit`) prior to `vite build`, alongside `scripts/verify-assets.mjs` to catch broken asset paths or unintended pricing copy.

---

## 14. Skills Demonstrated

- **Frontend Engineering:** React 18, TypeScript (strict typing), React Router v6, Vite bundling
- **Responsive & Mobile-First Web Design:** Tailwind CSS, mobile drawer & bottom navigation UX, safe-area inset handling
- **Component-Based Architecture:** Reusable UI primitives, separation of typed data modules from presentation components
- **Product Data Management:** Structured multi-category & multi-variant schema design, legacy URL compatibility
- **Asset & Media Optimization:** Automated Node.js + `sharp` WebP conversion pipeline and aspect-ratio preservation
- **Business Requirement Analysis:** Translating non-e-commerce B2B wholesale workflows into WhatsApp-driven lead generation
- **Client Collaboration & Iterative Delivery:** Incorporating ongoing client feedback, catalogue adjustments, and photography updates
- **Debugging, Testing & Deployment:** Build verification (`tsc --noEmit`, `vite build`), asset verification scripting, Git/GitHub workflow, and Vercel SPA deployment

---

## 15. Project Outcomes and Learning

Delivering this project from initial requirements through iterative client revisions and production deployment strengthened my ability to:

- **Translate real business needs into pragmatic software:** Designing around how wholesale buyers actually enquire (fast mobile discovery + pre-filled WhatsApp specifications) rather than over-engineering unneeded backend infrastructure.
- **Maintain data integrity across iterations:** Updating product variants, consolidating multi-size items, and replacing photography cleanly without breaking existing routes or component contracts.
- **Build for mobile-first constraints:** Balancing visual clarity, image framing, touch targets, and bundle size for smartphone users.

---

## 16. Developer Information

**Shreyash Chintalwar**  
Computer Science and Engineering (Artificial Intelligence & Machine Learning)

- **GitHub:** [https://github.com/chshreyash32](https://github.com/chshreyash32)
- **Live Project:** [https://bhagya-tableware.vercel.app/](https://bhagya-tableware.vercel.app/)

---

## 17. Ownership and Usage

- **Code & Engineering:** The frontend application code, component architecture, build scripts, and technical documentation in this repository were developed by **Shreyash Chintalwar** for this client project.
- **Client Assets & Brand Rights:** All business information, brand identity, the **BHAGYA Nature-Friendly Tableware** name and logo, heritage narrative, and product/artisan photographs belong exclusively to **BHAGYA Nature-Friendly Tableware**.
- **Usage:** This repository is maintained as a portfolio showcase of the delivered client project; no open-source license is granted for commercial reuse of the client's branding, content, or media assets.
