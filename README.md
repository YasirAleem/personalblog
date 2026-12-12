# Yasir’s portfolio and blog

Static [Astro](https://astro.build/) site based on [Pure](https://github.com/cworld1/astro-theme-pure) (starter 4.1.6). The theme’s license is in `LICENSE`.

Use Node.js 22.12+ on the 22.x line or Node.js 24 LTS.

```sh
npm ci
npm run dev
```

Open http://localhost:4321. Edit the introduction in `src/pages/index.astro`, the portfolio entries in `src/projects.ts`, and navigation, author details, and social links in `src/site.config.ts`.

## Writing

Add a Markdown or MDX file in `src/content/blog/`. Its filename becomes the URL under `/blog/`. For example:

```md
---
title: My next project
description: What I built and why.
publishDate: 2026-12-12
tags: [astro]
draft: true
---

Write the post here.
```

Remove `draft: true` to publish. Edit or replace the starter post and update its link in `src/projects.ts` if you change the filename.

## Build and publish

```sh
npm run check
npm run build
npm run preview
```

Pagefind indexes the production build; use preview to test search.

### Vercel

GitHub Actions deploys through the Vercel CLI without the Vercel GitHub integration. Keep the integration disconnected to avoid duplicate deployments. The project uses Node.js 24, the Astro preset, `npm run build`, and `dist/`.

Set repository Actions secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID`. Every PR targeting `main` runs checks and a build. Same-repository PRs (except Dependabot) also get a preview. Pushes to `main` deploy to production after checks pass. Find the deployment link in the Actions run summary. Vercel rebuilds the source with the target environment’s settings.

Canonical URLs, RSS, and the sitemap use `VERCEL_PROJECT_PRODUCTION_URL` even in previews, falling back to `VERCEL_URL` and then `http://localhost:4321`. Leave Vercel system environment variables enabled or set `SITE_URL` to a full origin such as `https://your-domain.example` to override automatic detection.
