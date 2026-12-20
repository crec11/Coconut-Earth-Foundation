import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

const serverEntry = fileURLToPath(new URL('./src/entry-server.tsx', import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  root: 'src',
  plugins: [react()],
  publicDir: false,
  server: {
    // The development server only sees src/, so videos and PDFs come from the live site.
    proxy: Object.fromEntries(
      ['/media', '/docs'].map((path) => [
        path,
        { target: 'https://coconutearth.foundation', changeOrigin: true },
      ]),
    ),
  },
  build: isSsrBuild
    ? {
        // Server bundle used only by scripts/prerender.mjs; deleted after pre-rendering.
        outDir: '../.ssr',
        emptyOutDir: true,
        rollupOptions: { input: serverEntry },
      }
    : {
        // GitHub Pages serves the repository root, so the client build is written there.
        // Never empty it: the root also holds the source tree.
        outDir: '..',
        emptyOutDir: false,
        assetsDir: 'assets',
      },
  test: {
    environment: 'jsdom',
    include: ['**/tests/**/*.test.{ts,tsx}'],
  },
}));
