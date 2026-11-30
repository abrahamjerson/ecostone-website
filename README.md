# Website for ECOSTONE ENGINEERS & MODELERS
Company website for ECOSTONE ENGINEERS & MODELERS, Kochi.

https://ecostoneengineers.com

## Tech stack

- [Next.js 16](https://nextjs.org) (static export), TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [sharp](https://sharp.pixelplumbing.com) for image optimisation
- [Web3Forms](https://web3forms.com) for the contact form
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) for hosting

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site to `out/` |
| `npm run lint` | Run ESLint |
| `npm run images` | Optimise project photos into `public/images/projects/` |
| `npm run logos` | Generate logos and favicons |

## Project structure

```text
src/
├── app/          # Routes
├── components/   # UI components
├── data/         # Site content: projects, services, careers, contact details
└── lib/          # Helpers
scripts/          # Image and logo build scripts
```

Site content is edited in `src/data/`. Project photos are read from `../Photos_by_Project/{Ongoing,Completed}/<project>/`, with `main.jpg` as the cover. Run `npm run images` after adding photos.

## Deployment

Pushes to `main` are built and deployed automatically by Cloudflare (`npm run build`, then `npx wrangler deploy`). See `wrangler.jsonc` for config.

## License

© ECOSTONE ENGINEERS & MODELERS. All rights reserved.
