# Love-XJJ

This repository hosts the **built/deployed** version of the romantic-themed
canvas app. It serves as the GitHub Pages deployment target.

## Source code

The source code lives in a separate repository:

- **[hansicong97/love-road-vue](https://github.com/hansicong97/love-road-vue)** — Vue 3 source, planning docs, tests, and the GitHub Actions workflow that builds and deploys this site.

## How deployment works

Pushing to `main` in the source repository triggers a GitHub Actions workflow
that:

1. Installs dependencies and runs `npm run build`.
2. Pushes the generated `docs/` directory into this repository's `main` branch.

GitHub Pages is configured to serve from the `docs/` folder on the `main` branch,
and the custom domain (via `docs/CNAME`) is preserved across builds.

> Do not commit source code or modify `docs/` manually here — it will be
> overwritten by the next automated build.