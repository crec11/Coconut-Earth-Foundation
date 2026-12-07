# Coconut Earth Foundation

React and TypeScript application built with Vite. Vite uses `src/index.html` as its entry point.
The production build pre-renders every route to static HTML in the project root, which GitHub Pages
serves. Commit the build output along with source changes.

## Getting started

Requires Node.js 22.12 or newer and Yarn.

```sh
yarn install
yarn dev
```

## Checks and build

```sh
yarn test
yarn lint
yarn format:check
yarn typecheck
yarn build
```

`yarn build` type-checks the app, builds it, and pre-renders one HTML file per route (listed in
`src/app/seo.ts`), plus `404.html`, `robots.txt` and `sitemap.xml`.
