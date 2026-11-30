# MAT-CUT SOLUTIONS — Corporate Website

Official web application for **MAT-CUT SOLUTIONS** (formerly SV Tools, est. 2006), an ISO 9001:2015 certified manufacturer of precision cutting tools, tool holders, special gauges, and jigs & fixtures.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Styling:** Tailwind CSS v3 + PostCSS + Autoprefixer
- **Icons:** Lucide React
- **Build & Preview:** `esbuild-wasm` + Node.js static server (`scripts/build.mjs`)

## Local Development

```bash
npm install
npm run dev
```

This builds the production bundle into `dist/` and starts the local server at `http://127.0.0.1:4173`.

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

Deploy the generated `dist/` directory to any static host (Netlify, Vercel, Cloudflare Pages, Nginx, or S3). Configure SPA fallback rewrites to serve `/index.html` for client-side routes (`/products`, `/services`, `/machinery`, `/sectors`, `/about`, `/contact`).

## Pre-Launch Configuration

1. **Contact Details:** Update `COMPANY_INFO` in `src/data/company.ts` with the official phone, WhatsApp, email, and plant address.
2. **Form Delivery:** Set `FORM_ENDPOINT` in `src/lib/formConfig.ts` to your Formspree, Web3Forms, or backend API endpoint.
3. **Testimonials:** Review `SHOW_TESTIMONIALS` and `CUSTOMER_TESTIMONIALS` in `src/data/company.ts`.
