# ECOSTONE ENGINEERS & MODELERS — Website

Company website for ECOSTONE ENGINEERS & MODELERS, Kakkanad, Kochi.

Live: https://ecostoneengineers.com

## Stack

- Next.js 16 (static export) + TypeScript
- Tailwind CSS v4
- sharp for image optimisation
- Web3Forms for the contact form
- Hosted on Cloudflare Workers (static assets)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Build static site to `out/` |
| `npm run lint` | Run ESLint |
| `npm run images` | Optimise photos from `../Photos_by_Project` into `public/images/projects` |
| `npm run logos` | Generate logos and favicons |

## Structure

```text
src/
  app/          pages
  components/   UI components
  data/         site content (projects, services, careers, contact details)
  lib/          helpers
scripts/        image and logo scripts
```

Content is edited in `src/data/`. Each project folder in `../Photos_by_Project` should have a `main.jpg`, used as the cover photo.

## Deployment

```mermaid
flowchart LR
    A[git push] --> B[GitHub]
    B --> C[Cloudflare build<br/>npm run build]
    C --> D[wrangler deploy<br/>serves out/]
    D --> E[ecostoneengineers.com]
```

Pushes to `main` are built and deployed automatically by Cloudflare. `wrangler.jsonc` serves the `out/` folder as static assets. The domain is registered at Porkbun and its DNS is managed on Cloudflare.

## License

© ECOSTONE ENGINEERS & MODELERS. All rights reserved.
