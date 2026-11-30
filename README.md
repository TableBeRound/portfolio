# Tucker Lavell · Senior QA Analyst

Source for my résumé contact site: a single page built with React, TypeScript and Vite.

Live: https://tableberound.github.io/portfolio/

## Run it locally

Requires Node.js 26 (see `.nvmrc`).

```bash
npm install
npm run dev        # dev server at http://localhost:5173/portfolio/
```

## Quality checks

```bash
npm run lint          # oxlint: catches likely bugs
npm run typecheck     # TypeScript: catches type errors
npm run format:check  # Prettier: consistent formatting
npm run check         # all three at once
```

## Build and deploy

```bash
npm run build      # production build into dist/
npm run preview    # serve the built site locally
```

Pushing to `main` deploys to GitHub Pages through GitHub Actions once CI passes.

## Editing content

All page copy lives in `src/content/site.ts`. Change the text there; component code doesn't need to change.
