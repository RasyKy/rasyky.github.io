# Ky Rasy portfolio

Single-page static site built with Astro. Live at https://rasyky.github.io

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview  # serve the built site
```

Needs Node.js 22.23 or newer (Astro requires it; the deploy workflow uses Node 24).

## Editing

- **Projects and links:** `src/data/projects.ts`
- **Screenshots:** replace `public/projects/<slug>.webp` (keep the same file names, 16:10 ratio, e.g. 800x500)
- **Colors and layout:** `src/styles/global.css`

## Demo videos

A project card gets a **Demo** button when its entry in `src/data/projects.ts` has a `videos` list *and* the files exist.
Nothing downloads until someone opens the dialog and presses play.

1. Put the screen recordings in `raw-videos/`, named after the video: `sof-student-app.mp4`, `sof-admin-portal.mp4`, ...
   (`raw-videos/` is git-ignored and never published, only the compressed copies are).
2. Run `node scripts/compress-videos.mjs` (needs `ffmpeg` on the PATH). It writes `public/videos/<name>.mp4`,
   `public/projects/<name>-poster.webp` and `src/data/video-meta.json`, and prints before/after sizes.
   Options: `--force`, `--only <name>`, `--poster <name>=<seconds>`.
3. **Check what the recording shows before publishing.** Emails, account names and URLs on screen end up on the
   internet. Add a `blur` box for each one in the `CONFIG` at the top of the script; it is applied to the published
   copy and its poster only, never to the raw file.

## Deploy

Pushing to `main` deploys automatically via `.github/workflows/deploy.yml`.
Pages source must be set to **GitHub Actions** in the repo settings.
