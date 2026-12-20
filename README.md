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

Run `yarn test:e2e` after a build for browser tests (the first time, run
`yarn playwright install chromium`), and `yarn check:live` after a release.

## Hosting limits

GitHub Pages cannot set custom response headers, so security headers such as a content security
policy, and cache times other than its fixed 10 minutes, would need a proxy or a different host. It
also cannot redirect files, which is why the old video addresses keep their own copies.
