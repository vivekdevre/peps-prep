# PEPS Prep Frontend

React, TypeScript, Vite, and Tailwind CSS frontend for the PEPS Prep Chapter 01 preview. This project runs and builds independently of the Spring Boot API.

Chapter content is organized in `src/content/chapter01.ts`: eight topics, two subtopics per topic, 16 knowledge-check questions, chapter section locators, and links to the official NBEO sources listed in the supplied chapter.

## Run locally

Requirements: Node.js 22.12 or later.

```sh
npm install
npm run dev
```

Open `http://localhost:5173`. Create a static production build with `npm run build`; Vite writes it to `dist/`.

The supplied narration is in `public/assets/` and is available from the chapter overview. The 16-slide visual guide is rendered from the source-grounded content module. The Pages preview is static and does not require the API. Sign-in is a preview affordance; authentication is not included.

## GitHub Pages

This directory can be pushed as the root of the `peps-prep` repository. Its `.github/workflows/pages.yml` builds the app for the repository's Pages path and deploys `dist/`. In repository settings, set **Build and deployment → Source → GitHub Actions**.

If keeping the monorepo, use the root `.github/workflows/pages.yml` instead.
