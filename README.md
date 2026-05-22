# Certified Freelancer

Marketing / waitlist landing page for Certified Freelancer.

Built with [TanStack Start](https://tanstack.com/start) (React 19), TanStack Router,
Tailwind CSS v4, shadcn/ui, and framer-motion. Package manager: [Bun](https://bun.sh).

## Develop

```bash
bun install
bun run dev      # http://localhost:8080
```

## Build

There are two build targets, selected by the `DEPLOY_TARGET` env var.

| Target            | Command                                | Output        | Notes                                   |
| ----------------- | -------------------------------------- | ------------- | --------------------------------------- |
| Cloudflare Worker | `bun run build`                        | `dist/server` | SSR worker (see `wrangler.jsonc`)       |
| Static (Pages)    | `DEPLOY_TARGET=pages bun run build`    | `dist/client` | Prerendered static HTML, no server      |

For a static build served from a subpath, set `BASE_PATH` (must start and end with
`/`), e.g. `BASE_PATH=/certifiedfreelancer.com/`.

## Deploy

Pushing to `main` triggers [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml),
which builds the static target and publishes `dist/client` to **GitHub Pages**.
Enable Pages with **Settings → Pages → Source: GitHub Actions**.

The published URL is `https://<user>.github.io/<repo>/`.
