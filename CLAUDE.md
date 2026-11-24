# Open House Flyer App

Full-stack Next.js app for Cliffco Mortgage Bank loan officers to generate co-branded open house flyers with partner realtors.

## What it does
- LOs log in and create printable/shareable flyers for open house events
- Property info, photos, and loan scenario rates are entered manually (no MLS or Optimal Blue integration in phase 1); monthly P&I is auto-calculated from the entered rate/term
- Four flyer templates, each co-branded with the realtor's headshot, logo, and colors
- PDFs generated server-side; shareable public link via unique token
- Admin panel for managing LO accounts and company settings

## Tech stack
- **Framework**: Next.js 16 (App Router, Turbopack)
- **Auth**: NextAuth v5 (JWT strategy, credentials provider)
- **Database**: Neon (serverless PostgreSQL) via Prisma
- **Storage**: Local filesystem in dev (`public/uploads/`); swap `STORAGE_PROVIDER` for S3/R2 in prod
- **Styling**: Tailwind v4 (CSS-first config), shadcn/ui components
- **PDF**: Puppeteer

## Running locally
```bash
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

Requires a `.env.local` file — see `.env.local.example` for all required variables.

Default admin login after seed: `admin@cliffcomortgage.com` / `ChangeMe123!`

## Key files
- `src/proxy.ts` — NextAuth middleware (route protection)
- `src/lib/auth.ts` — NextAuth config
- `src/app/admin/` — Admin panel (company settings, LO management)
- `src/app/dashboard/` — LO portal (flyers, realtors, profile)
- `src/components/flyer-templates/` — Four flyer template components
- `prisma/schema.prisma` — Database schema

## Brand
2026 guidelines (`branding/Assets & Logos/Brand Guide/Cliffco_Brand_Guidelines.pdf`): black, white and one blue. No purple.
- **Black** (primary): `#0d0d0d` — buttons, headlines, the plate
- **White** (primary): `#ffffff` — every background
- **Sky** (accent): `#bde8f1` — used sparingly (one boxed word, chart highlight); never on buttons, borders, or body text
- **Graphite** (panels): `#3d4040` — body text on white, cards on black
- **Soft Gray** (body on black): `#b3b2b4`
- **Airy Gray** (light surface): `#f0eef1` — hover/active surfaces, muted panels
- **Fonts**: Outfit (primary — headlines/body/buttons, via `next/font/google`), IBM Plex Mono (labels, figures, NMLS numbers — `font-mono`)
- Square corners throughout (`--radius: 0` in `globals.css`)
- Logo files: `public/logo-black.png` (black plate, on light), `public/logo-white.png` (white plate, on dark), `public/logos/Icon Black.png` / `Icon White.png` (CMB icon, <96px uses)
- `company.logoUrl` (shown in the flyer footer) is a DB-stored upload via Admin → Company Settings, not a static file — re-upload the new logo there separately

## Related repos
- **cliffcomortgage/cliffco-site** — Main Cliffco website, microsites, brand assets, email campaigns
  - Brand guidelines: `cliffco-site/brand/`
  - Email templates: `cliffco-site/email-campaigns/`
