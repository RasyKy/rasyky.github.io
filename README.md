# Ky Rasy portfolio

Single-page static site built with Astro. Live at https://rasyky.github.io

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview  # serve the built site
```

Needs Node.js 18 or newer.

## Editing

- **Projects and links:** `src/data/projects.ts`
- **Screenshots:** replace `public/projects/<slug>.webp` (keep the same file names, 16:10 ratio, e.g. 800x500)
- **Colors and layout:** `src/styles/global.css`

## Deploy

Pushing to `main` deploys automatically via `.github/workflows/deploy.yml`.
Pages source must be set to **GitHub Actions** in the repo settings.
