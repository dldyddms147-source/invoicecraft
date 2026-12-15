# InvoiceCraft — Free Online Invoice Generator for Freelancers

A fast, privacy-first, client-side PDF invoice generator built for global freelancers and independent contractors. Zero backend cost, zero sign-up wall, and instant crisp vector PDF downloads.

## Features
- **Live Split-Screen Editor & A4 Preview**
- **3 Professional Templates** (`Modern`, `Minimal`, `Classic`) + custom brand accent color & logo upload
- **Invoice / Estimate / Receipt** modes
- **16+ Global Currencies** (`USD`, `EUR`, `GBP`, `CAD`, `AUD`, `JPY`, `KRW`, `SGD`, `CHF`, `INR`, etc.)
- **Instant Vector PDF Export** (powered by `jsPDF`, lazily loaded for fast page speed)
- **100% Browser-Private Local Storage** — auto-save draft, reusable sender profile, local history with sequential numbering (`INV-001` -> `INV-002`), and JSON backup/restore
- **SEO & Monetization Ready** — JSON-LD structured data (`WebApplication` + `FAQPage`), affiliate toolkit slots, and non-intrusive AdSense placement

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Deploy directly on **Vercel** or **Cloudflare Pages** (Framework: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).

See [MONETIZATION_GUIDE.md](./MONETIZATION_GUIDE.md) for deployment, SEO, and monetization steps.
