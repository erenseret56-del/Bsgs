# Bhavan Sashank Global School (BSGS) — Website

Official landing page for **Bhavan Sashank Global School**.
_Inspiring Minds, Shaping Futures._

Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4 and Lucide icons.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Project structure

```
public/assets/            Logo and logo icons
src/assets/images/        Photographs (WebP, imported in site.ts)
src/app/                  Layout, page, global styles, API routes
src/app/api/enquiry/      Admission enquiry endpoint
src/components/layout/    Navbar, Footer
src/components/sections/  One component per landing-page section
src/components/ui/        Shared UI (ImageSlot, Reveal, SectionHeading, Logo)
src/lib/site.ts           All editable content & configuration
```

## Editing content

Almost everything is edited in **`src/lib/site.ts`**:

- **Contact details** — fill in `contact.address`, `phone`, `email`, `officeHours`.
- **Google Map** — paste the embed `src` URL into `contact.mapEmbedUrl`.
- **Social links** — fill in `socials`.
- **Photos** — put the new file in `src/assets/images/` (WebP/JPG, ≤ 1400px on
  the long side) and change the matching import at the top of `site.ts`.
  Set a slot to `null` to show a styled placeholder. Current photos are
  Unsplash stock stand-ins — replace them with real school photos.
- **Live domain** — set `site.url` for SEO metadata.

## Before launch

The enquiry form posts to `/api/enquiry`, which currently validates and logs
submissions only. Connect it to email, a database or a CRM in
`src/app/api/enquiry/route.ts`.
