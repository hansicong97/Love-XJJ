# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 romantic/couple-themed web app ("love-with-xjj") featuring canvas-based animations. The app uses hash-based routing and is designed to be deployed to GitHub Pages (`docs/` output directory).

## Commands

```bash
npm run serve     # Start dev server with hot reload
npm run build     # Build for production (outputs to docs/)
npm run test:unit # Run Jest unit tests
```

Run a single test file: `npx vue-cli-service test:unit tests/unit/Example.spec.js`

## Architecture

- **Vue 3** with Options API (not Composition API)
- **Vue Router 4** with hash history (`createWebHashHistory`)
- **Vuex 4** (store is currently empty, ready for state management)
- **Path alias**: `@` maps to `src/`
- **Styling**: LESS with global styles in `src/assets/less/`

### Key Components

- `src/components/canvas/Heart.vue` - Main canvas animation showing floating hearts that gravitate toward a heart shape. Uses an external `lettuce` library for event handling and routing.
- `src/views/HomeView.vue` - Single-page entry point that renders the Heart component
- `src/main.js` - App bootstrap, imports global LESS styles
- `public/lib/heart/lettuce` - Third-party animation library (event/router/promise/fx modules)

### Build Config

- `vue.config.js` configures output to `docs/` directory for GitHub Pages
- `public/config/CNAME` is copied to root during build for custom domain setup
- Browser target is configured via `.browserslistrc`

### Testing

Jest configured via `@vue/cli-plugin-unit-jest`. Test files live in `tests/unit/`.