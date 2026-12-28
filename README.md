# PEPS Prep Frontend

React, TypeScript, Vite, and Tailwind CSS frontend for the PEPS Prep Chapter 01 preview. This project runs and builds independently of the Spring Boot API.

## Run locally

Requirements: Node.js 22.12 or later.

```sh
npm install
npm run dev
```

Open `http://localhost:5173`. Create a static production build with `npm run build`; Vite writes it to `dist/`.

The supplied deck and narration are in `public/assets/`. The Pages preview is static and does not require the API. Sign-in is a preview affordance; authentication is not included.

## GitHub Pages

This directory can be pushed as the root of the `peps-prep` repository. Its `.github/workflows/pages.yml` builds the app for the repository's Pages path and deploys `dist/`. In repository settings, set **Build and deployment → Source → GitHub Actions**.

If keeping the monorepo, use the root `.github/workflows/pages.yml` instead.
