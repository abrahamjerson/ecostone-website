# Ecostone Engineers & Modelers: website

Static Next.js site, hosted on Cloudflare Pages. The full plan and deployment steps are in `../PLAN.md`.

| Command | What it does |
|---|---|
| `npm run dev` | Run locally at http://localhost:3000 |
| `npm run images` | Convert photos from `../Photos_by_Project` into fast WebP files |
| `npm run build` | Build the finished site into `out/` |
| `npm run lint` | Check the code |

To add a project: add a photo folder, add an entry in `src/data/projects.ts`, run `npm run images`, then commit and push.
