# Visioners School Kandisi — Marketing Website

Marketing website rebuild for **Visioners School Kandisi** (Kandisi Road, Ongata Rongai, Kenya), built with React 19, TypeScript, and Vite.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Lint check:

```bash
npm run lint
```

## Architecture & Extensibility

- **`src/styles/tokens.css`** — Central design tokens for the palette (`#1B6DB4`, `#135087`, `#000000`, `#FFFFFF`, `#E2E5E8`, `#F4F7FA`), fluid typography (`Bricolage Grotesque` + `Figtree`), spacing, radii, and motion timings.
- **`src/styles/global.css`** — Base typography, accessible `:focus-visible` states, shared buttons, inner page layout primitives, and `@media (prefers-reduced-motion: reduce)` handling.
- **`src/data/school.ts`** — Single source of truth for school details, core values, mission, learning stages, testimonials, news, events, and overlay menu structure.
- **`src/data/media.ts`** — Central media registry pointing to local placeholder images in `public/images/placeholders/`.
- **`src/services/inquiryService.ts`** — Pluggable enquiry submission layer with honeypot/timing spam checks and a `TODO` hook for connecting an API endpoint, EmailJS, or Formspree.
- **`src/router/RouterContext.tsx`** — Lightweight client-side History API router supporting `/`, `/about`, `/academics`, `/student-life`, `/news`, `/contact`, and `/inquire`, plus per-page `<title>`, `<meta name="description">`, and Open Graph updates.

## Before Launch Checklist

1. **Replace placeholder photography** in `public/images/placeholders/` and update `src/data/media.ts` with real WebP/AVIF + JPEG photographs (navy graduation gowns, pink two-storey courtyard, classroom instruction, cultural days).
2. **Drop in official logo** inside `src/components/SchoolLogo.tsx` (pass `logoImageSrc`).
3. **Confirm marked copy `[CONFIRM]`** in `src/data/school.ts` and `src/pages/*` (quotes from Ann Mugambi, Janerose Nyaga, Mama Bobo; visiting hours; response SLA; social profile URLs).
4. **Connect live enquiry backend** inside `src/services/inquiryService.ts` (`// TODO:`).
5. **Embed Google Maps pin** on `src/pages/ContactPage.tsx` and `src/pages/InquiryPage.tsx`.
