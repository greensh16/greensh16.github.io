# Sam Green's website

Personal site for research software, publications, documentation, and writing. Built with [Astro](https://astro.build/) and Tailwind CSS, and published at [greensh16.github.io](https://greensh16.github.io/).

## Local development

Requires Node.js 22 and pnpm 10 (matching the GitHub Pages workflow).

```bash
pnpm install --frozen-lockfile
pnpm dev
```

## Checks and build

```bash
pnpm check   # Astro and TypeScript diagnostics
pnpm lint    # Biome
pnpm build   # Static site plus Pagefind search index in dist/
```

`pnpm build` runs the Pagefind indexing step automatically. Search works in a production build, so use `pnpm preview` to check it locally.

## Where to edit

- `src/pages/index.astro`: homepage and selected work
- `src/pages/software.astro`: software category landing page
- `src/pages/software/[category].astro` and `src/data/software.ts`: category pages and project listings
- `src/pages/publications.astro`: publication record
- `src/pages/docs/`: documentation landing page and guides
- `src/content/post/`: articles
- `src/site.config.ts`: site metadata and navigation
- `src/styles/global.css`: shared colors and typography
- `public/`: favicon and social images

## Publishing

The workflow in `.github/workflows/deploy.yml` builds and deploys the `astro-site` branch to GitHub Pages when that branch is pushed. It can also be run manually from GitHub Actions.
