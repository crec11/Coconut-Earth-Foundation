// Writes one static HTML file per route, plus 404.html, robots.txt and sitemap.xml,
// using the client build's index.html as the template and the server bundle in .ssr/.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = join(rootDir, '.ssr');
const headPlaceholder = '<!--app-head-->';
const appPlaceholder = '<!--app-html-->';

const { buildHeadTags, buildRobotsTxt, buildSitemap, notFoundPage, render, sitePages } =
  await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

const template = await readFile(join(rootDir, 'index.html'), 'utf8');

if (!template.includes(headPlaceholder) || !template.includes(appPlaceholder)) {
  throw new Error('index.html is missing the pre-render placeholders. Run `vite build` first.');
}

for (const page of [...sitePages, notFoundPage]) {
  const appHtml = await render(page.path);
  // Replacer functions keep "$" in page text (such as "$500,000") from being read as patterns.
  const html = template
    .replace(headPlaceholder, () => buildHeadTags(page))
    .replace(appPlaceholder, () => appHtml);
  const outputPath = join(rootDir, page.outputFile);

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html);
  console.log(`pre-rendered ${page.path} -> ${page.outputFile}`);
}

const today = new Date().toISOString().slice(0, 10);
await writeFile(join(rootDir, 'sitemap.xml'), buildSitemap(sitePages, today));
await writeFile(join(rootDir, 'robots.txt'), buildRobotsTxt());
await rm(ssrDir, { recursive: true, force: true });
