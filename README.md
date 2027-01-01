# AscardX Era — Official Corporate Website

Corporate Information Technology & Digital Solutions website for **AscardX Era** (under **Moaz Group of Companies**), matching the official design palette of the live [AscardX Era CRM](https://ascardx-era-crm.vercel.app).

## Brand Tokens (Aligned With CRM)
- Deep Corporate Navy: `#071b3a` (`navy`), `#12326b` (`navy-700`), `#1a4286` (`navy-600`)
- Brand Blue: `#087bff` (`brand`), `#0668d9` (`brand-600`), `#dcebff` (`brand-100`)
- Electric Cyan Accent: `#27d8ff` (`cyan`)
- Light / Dark Theme toggle synced with `localStorage.getItem('theme')`

## Pages & Routes
- `/` — Home (hero, philosophy, 12-service filterable grid, 4-phase process, industries, core values, CRM portal band, clearly separated educational initiative strip, CTA)
- `/about` — About AscardX Era, Moaz Group of Companies, Vision, Mission, 8 Core Values, Brand Personality
- `/services` — Filterable catalog of all 12 commercial services
- `/services/:slug` — Dedicated detailed page for each of the 12 core services:
  1. `web-development`
  2. `custom-software-development`
  3. `ai-automation-solutions`
  4. `mobile-application-development`
  5. `ui-ux-design`
  6. `graphic-design-brand-identity`
  7. `wordpress-development`
  8. `e-commerce-development`
  9. `digital-marketing`
  10. `search-engine-optimization`
  11. `it-consulting`
  12. `business-technology-solutions`
- `/industries` — Detailed view of all 8 target sectors
- `/initiatives` — Free Educational Workshops (explicitly separated from commercial IT services)
- `/contact` — Business inquiry form with service pre-selection, validation, copy-summary preview, CRM link, and placeholder contact fields

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deploy
```bash
npm run build
```
`vercel.json` is pre-configured with SPA rewrites so direct routes like `/services/ai-automation-solutions` work cleanly on Vercel.

## Pre-Launch Checklist (Replace Placeholders)
Update these placeholders in `src/data/company.ts`:
- `contactPlaceholders.email` — Official business email
- `contactPlaceholders.phone` — Official phone / WhatsApp number
- `contactPlaceholders.location` — Verified office address
- `contactPlaceholders.hours` — Business hours & time zone
- `contactPlaceholders.linkedin` / `social` — Verified social links
- `EDUCATIONAL_INITIATIVE.schedulePlaceholder` — Upcoming free workshop schedule (when available)
- Connect the Contact Form (`src/pages/ContactPage.tsx`) to your CRM API/webhook or email service.
