## Project

Personal portfolio (https://badamczyk.eu): static single-page Astro site in `en`, `fr`, `nl`, `pl`, with Tailwind v4 and TypeScript, deployed to Vercel.

## Commands

Use pnpm.

```bash
pnpm dev                            # localhost:4321
pnpm build                          # astro check && astro build
pnpm test                           # vitest run
pnpm vitest run path/to/x.test.ts   # single file
pnpm format                         # prettier --write src
pnpm format:check                   # prettier --check src (also run in CI)
```

## Workflow

- Branches: `dev` → PR to `test` → `main`.
- `test.yml` runs `astro check`, `pnpm format:check` and tests on `test`. `prod.yml` deploys `main` to Vercel with no tests.
- Env vars (`PUBLIC_RECAPTCHA_*`, `PUBLIC_EMAILJS_*`) are declared in `src/env.d.ts` and set in a local `.env`.

## Architecture

`src/pages/[...lang].astro` is the only page. It emits one route per key of `SITE_CONFIG` (`en` at `/`, others at `/<lang>/`).

Every text change needs all four languages, in one of:

- `src/content/siteConfig.ts`: title, description, nav, social links
- `src/content/siteContent.ts`: section bodies
- `src/content/ui.ts`: UI strings via `useTranslations(lang)`