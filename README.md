# Project: Radhe Radhe Shopping Mall

Initial frontend foundation (Phase 1) for **Radhe Radhe Shopping Mall**, a family apparel and readymade garment store in Khushkibagh, Purnea, Bihar, India.

## Tech Stack

- **React 19** + **Vite 6**
- Modular CSS with centralized design tokens (`src/styles/tokens.css`)
- Semantic, accessible HTML and responsive layout (mobile, tablet, desktop)
- Zero unnecessary runtime dependencies

## Current Scope (Phase 1)

- **Header** — Logo placeholder (easy to replace), store name, responsive navigation (`Home`, `Location`, `Contact`)
- **Hero** — Minimal editorial hero with flexible slot for future store photography
- **Location** — Verified store address
- **Contact** — Click-to-call phone link and email link
- **Footer** — Store name, concise location, contact details, copyright notice

## Brand Palette

- Primary royal brown: `#511D00` (hover accent: `#6D2A04`)
- Secondary champagne beige: `#C8AD8A`
- Antique gold accent: `#B89158`
- Light ivory-beige: `#F5EBDD`
- White: `#FFFFFF`
- Dark text: `#2E1203`

## Brand Assets

- Official logo: `src/assets/logo.png` (cropped with transparent background)
- Hero backdrop: `src/assets/hero-backdrop.jpg`
- Both are configured in `src/config/site.js`.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Project Structure

```text
src/
├── assets/         # Official logo and future photography
├── components/
│   ├── common/     # BrandLogo, Container, inline SVG Icons
│   ├── layout/     # Header, Footer, MainLayout
│   └── sections/   # HeroSection, LocationSection, ContactSection
├── config/         # Single source of truth for brand details (site.js)
├── features/       # Reserved for future e-commerce domain modules
├── hooks/          # Reserved for future reusable hooks
├── pages/          # Page compositions (HomePage)
├── services/       # Reserved for future API clients
├── styles/         # tokens.css, reset.css, global.css
└── utils/          # Reserved for future shared utilities
```
