# AGENTS.md — Lucimar S.R.L. Demo (`lucimar-demo`)

- Stack: React 18 + Vite 5 + TypeScript + Tailwind CSS + bundled `@fontsource-variable/*` fonts.
- Assets: Original company assets (`logo.png`, `hero.jpg`, `echipa.jpg`) + utility sector visuals stored locally in `public/images/` (`base: './'` compatible with both `/demo/lucimar/` and GitHub Pages `/lucimar-demo/`).
- Verification:
  - `npm run typecheck && npm run build`
  - Local `impeccable detect --json src/` must return `[]`.
- Deployment:
  - GitHub Pages (`Burli9893/lucimar-demo`, branch `gh-pages`)
  - Oracle Nginx static folder `/var/www/demo/lucimar/` (do NOT commit `dist/` or `node_modules/` to `main`).
