// Removes the previous build output from the repository root before a new build.
import { readFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptsDir = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(scriptsDir, '..');
const { paths } = JSON.parse(await readFile(join(scriptsDir, 'build-outputs.json'), 'utf8'));

await Promise.all(
  paths.map((output) => rm(join(rootDir, output), { recursive: true, force: true })),
);
