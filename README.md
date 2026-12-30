# Chalooo — Product Marketing Website

The standalone marketing website for [Chalooo](https://chalooo-app.vercel.app/), kept completely separate from the main application repository.

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Building for Production

```bash
npm run build
npm run preview
```

Output is emitted to `./dist` using relative asset paths (`base: './'` in `vite.config.ts`) so it works identically on root domains and GitHub Pages project subpaths.

## Deploying to GitHub Pages

This project includes a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Create a new GitHub repository (for example, `chalooo-website`).
2. Push this directory to the `main` branch.
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Every push to `main` builds and publishes the site automatically.

## Deploying to Vercel

1. Import this repository into Vercel.
2. Vercel auto-detects Vite (`npm run build`, output directory `dist`).
3. Click **Deploy**.

## Assets

- App screenshots inside `public/screenshots/` are copied directly from `Chalooo/docs/screenshots/`.
- Brand mark SVG/PNGs in `public/brand/` derive from `Chalooo/design/logo/`.
- Editorial travel imagery inside `public/images/` is bundled locally for zero broken links and fast loading.
- All sample financial figures (Swat Trip / Swat Adventure) match `Chalooo/design/sample-trip.json` and `Chalooo/README.md`.
