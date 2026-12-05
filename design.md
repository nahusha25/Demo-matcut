# MATCUT SOLUTIONS — UI/UX Design Specification (`design.md`)

> **Scope & Data Preservation Rule:**  
> This document defines the **UI/UX visual system and component layout** for MATCUT SOLUTIONS. When applying this design to the production codebase (`dev.matcutsolutions.com`), **keep all existing data sources, bootstrap payloads, routes, product catalogs, machine specs, and section order in the exact same places**—update only the styling, layout structure, and visual components.

---

## 1. Color Palette (MATCUT Brand System)

Derived from the MATCUT corporate profile cover and original monogram logo:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **MATCUT Steel Blue** | `#1c4e80` | Header bar, active tabs, primary buttons, hero right angled panel, 6-column hero stats bar, testimonial highlight card |
| **MATCUT Blue Dark** | `#153b61` | Button hover states, header bottom border, card borders on blue surfaces |
| **Light Steel Surface** | `#eceef1` | Hero left background, product explorer stage, service tabs/cards, breadcrumbs, modal body |
| **Brushed Steel Grey** | `#dfe3e8` | Page body background, alternating section backgrounds, secondary inputs/buttons |
| **Steel Border** | `#b8bec5` / `#c9ced4` | 1px hairline card borders and section dividers |
| **Warm Gold Accent** | `#f4cb63` (hover `#e5b53c`) | `GET QUOTE` CTA, hero corner accent triangle, `2006` stat highlight, `Φ0.1 – 25 mm` tag, active tab indicators |
| **Dark Steel** | `#1e2126` / `#2a2d32` | Primary body text, Plant & QC dark gallery section, footer, bottom CTA banner |
| **Logo Royal Blue** | `#23398d` | MATCUT monogram `M` and center stem/crossbar |
| **Logo Periwinkle** | `#7982c2` | MATCUT monogram top inverted triangle |

---

## 2. Typography & Layout Container

- **Fonts:**
  - Primary UI & Headings: `'Plus Jakarta Sans', sans-serif` (weights `400, 500, 600, 700, 800`)
  - Technical Specs & Counters: `'JetBrains Mono', monospace` (weights `500, 600`)
- **Full-Width Container (`.container-x` in `src/index.css`):**
  - `width: 100%; max-width: 1560px; margin: 0 auto;`
  - Horizontal padding: `1rem` (mobile), `1.5rem` (`640px+`), `2.5rem` (`1024px+`), `3.5rem` (`1440px+`).

---

## 3. Component & Section UI Mapping

### A. Single-Row Command Header (`src/components/Header.tsx`)
- **Background:** Sticky `#1c4e80` with `border-b border-[#153b61]`.
- **Left:** `<MatcutLogo dark />` + subtle `ISO 9001:2015` indicator (`2xl:inline-flex`).
- **Center:** Single-row `whitespace-nowrap` navigation links (`Overview`, `Catalogue`, `Reconditioning`, `Plant & QC`, `Industries`, `Company`, `Contact`). Active item uses `bg-white/15 text-[#f4cb63]`.
- **Right:** `Find Tool / Machine` button (toggles an expandable `#153b61` search drawer below the header) + `#f4cb63` `GET QUOTE` button.

### B. Original MATCUT Logo (`src/components/MatcutLogo.tsx`)
- On dark/blue backgrounds (`dark={true}`), render the `#23398d` + `#7982c2` monogram inside a crisp white rounded square (`bg-white p-1 rounded-md`), paired with white `MATCUT` and `text-blue-200` `SOLUTIONS` text.

### C. Hero Section (`src/components/home/HeroSection.tsx`)
- **Surface:** `#eceef1` light-steel background with a right-side `#1c4e80` angled panel (`clip-path: polygon(14% 0, 100% 0, 100% 100%, 0% 100%)`) and bottom-right `#f4cb63` triangle accent.
- **Left Column:**
  - Eyebrow with `border-l-4 border-[#1c4e80]` (`ISO 9001:2015 CERTIFIED · SV TOOLS (2006) → MATCUT SOLUTIONS`).
  - `h1` headline with `text-[#1c4e80]` highlight span.
  - Short summary paragraph + 2 CTAs (`Explore Interactive Catalogue` in `#1c4e80`, `Request Quote` outlined `#1c4e80`).
- **Right Column:**
  - Dark framed (`#1e2126`) studio tool photograph (`/images/hero-tools.jpg`) with `#f4cb63` top-left badge (`Φ0.1 – 25 mm Carbide & PCD`) and two subtle guarantee items below.
- **Bottom 6-Column Overview Bar (`bg-[#1c4e80]`):**
  - Full-width 6-column grid (`2006 YEAR FOUNDED` in `#f4cb63`, `~1,000 PRODUCTS`, `~2,600 CUSTOMERS`, `60–70 EMPLOYEES`, `23+ States STATES COVERED`, `28,500 sq.ft PLANT AREA`).

### D. Major Customers Marquee (`src/components/home/CustomerMarquee.tsx` + `src/components/CustomerLogoBadge.tsx`)
- **Surface:** `#e8eaed` with `border-b border-[#b8bec5]`.
- **Layout:** Centered `OUR MAJOR CUSTOMERS` heading + borderless horizontal infinite marquee (`animate-marquee`, pauses on hover) with left/right `#e8eaed` gradient fades.
- **Logos:** Render original customer logos directly without card borders, with a muted sector label below each logo.

### E. Interactive Split-Pane Product Explorer (`src/components/home/ProductShowcase.tsx`)
- **Surface:** `#dfe3e8` section background; `#eceef1` explorer container (`border-[#b8bec5]`).
- **Left Rail (`lg:col-span-4`):** Vertical list of the 8 product categories (`01`–`08`). Active category uses `border-l-4 border-[#f4cb63] bg-[#1c4e80] text-white`.
- **Right Stage (`lg:col-span-8`):** Displays selected category badge, title, description, `Full Specs` + `Quote` buttons, sub-product cards (hiding image container when `image === ''`), and key applications footer.

### F. Dark-Steel Plant & QC Gallery (`src/components/home/PlantBaySwitcher.tsx`)
- **Surface:** `#1e2126` dark steel section.
- **Controls:** Department filter tabs (`PCD Department`, `Carbide Section`, `Tool Holder Section`, `Quality Check Lab`), active tab in `#f4cb63` with `#1e2126` text.
- **Stage:** `#2a2d32` 12-column card with left machine photo + prev/next carousel controls (`1 / N`) and right technical spec sheet + quick-jump machine pills. Items without photos render a clean centered spec panel.

### G. 3-Tab Reconditioning Switcher (`src/components/home/ServicesOverview.tsx`)
- **Surface:** `#eceef1` section; `#dfe3e8` active detail container.
- **Tabs:** 3 horizontal selector cards (`01 Re-Lapping`, `02 Re-Tipping`, `03 Re-Grinding`); active tab in `#1c4e80` with `#f4cb63` index label.
- **Detail Panel:** Shows service image (if present), description, 3-step workflow card, key benefits card, and `Schedule {Service}` button.

### H. Customer Testimonials Carousel (`src/components/TestimonialsGrid.tsx`)
- **Home Variant:** Split 12-column layout on `#eceef1`: left heading + prev/next arrow buttons (`01 / 04` counter); right `#1c4e80` highlight quote card with `#f4cb63` quote icon and author name.
- **About Variant:** Clean 2-column grid of `#eceef1` cards. Guarded by `SHOW_TESTIMONIALS`.

### I. Stats Ledger, Sectors Directory & Bottom CTA (`src/components/home/StatsAndSectors.tsx`)
- **Stats Ledger:** 6-column typographic strip with `1px` hairline dividers (`divide-gray-300 border-y border-gray-300`), no boxed cards.
- **Sectors Directory:** 2-column hairline-divided list (`divide-y divide-gray-200 border-y border-gray-200`).
- **Bottom CTA:** `#1e2126` banner with `#f4cb63` eyebrow and `#f4cb63` `Request a Quote` button.

### J. Inner Pages & Modals
- **Breadcrumbs (`src/App.tsx`):** Slim `#eceef1` bar below the header on non-home routes (`Overview / Catalogue / ...`).
- **Catalogue Page (`src/pages/ProductsPage.tsx`):** Includes `Cards` / `Spec Table` view toggle and a Product Quick-View modal.
- **Machinery Page (`src/pages/MachineryPage.tsx`):** Includes department counts on tabs and a dark `#1e2126` photo lightbox modal.
- **Forms (`QuoteModal.tsx`, `ContactPage.tsx`):** Keep validation, honeypot, cooldown, and `isSubmitting` states; style inputs with `border-slate-300 focus:border-[#1c4e80]` and primary actions in `#1c4e80`.
