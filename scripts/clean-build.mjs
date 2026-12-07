// Removes the previous build output from the repository root before a new build.
import { rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const buildOutputs = [
  'index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'assets',
  'dev',
  '.ssr',
];

await Promise.all(
  buildOutputs.map((output) => rm(join(rootDir, output), { recursive: true, force: true })),
);
