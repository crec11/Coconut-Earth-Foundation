// Read-only checks of the published site. Usage: yarn check:live [base address]
const siteUrl = 'https://coconutearth.foundation';
const base = (process.argv[2] ?? siteUrl).replace(/\/+$/, '');
const videos = [
  'before_the_fire',
  'before_the_fire_ulingan',
  'kiln',
  'burning_log_1',
  'burning_log_2',
  'burning_square',
];
const pdfs = ['CEF_Donor_One_Page_Key_Points', 'CEF_Donor_Full_Presentation'];
const internalPaths = [
  '/agents.md',
  '/README.md',
  '/package.json',
  '/scripts/prerender.mjs',
  '/src/main.tsx',
  '/docs/knowledge_bank/',
  '/docs/knowledge_bank/README.md',
];
let failures = 0;

function report(ok, message) {
  if (!ok) failures += 1;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${message}`);
}

function get(path, headers = {}) {
  return fetch(`${base}${path}`, {
    headers,
    redirect: 'manual',
    signal: AbortSignal.timeout(30_000),
  });
}

async function checkStatus(path, expected) {
  const response = await get(path);
  await response.body?.cancel();
  report(response.status === expected, `${path} returns ${expected} (got ${response.status})`);
}

async function checkPage(url) {
  const path = new URL(url).pathname;
  const response = await get(path);
  const canonicals = [...(await response.text()).matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  report(
    response.status === 200 && canonicals.length === 1 && canonicals[0][1] === url,
    `${path} loads directly with one matching canonical link`,
  );

  if (path !== '/') {
    const bare = await get(path.slice(0, -1));
    await bare.body?.cancel();
    const target = new URL(bare.headers.get('location') ?? '', `${base}/`).pathname;
    report(
      [301, 308].includes(bare.status) && target === path,
      `${path.slice(0, -1)} permanently redirects to ${path}`,
    );
  }
}

async function checkFile(path, type) {
  const response = await get(path, { range: 'bytes=0-1023' });
  const contentType = response.headers.get('content-type') ?? '';
  await response.body?.cancel();
  report(
    response.status === 206 && contentType.startsWith(type),
    `${path} serves ${type} in ranges (got ${response.status} ${contentType})`,
  );
}

const robots = await (await get('/robots.txt')).text();
report(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`), '/robots.txt names the sitemap');

const sitemap = await (await get('/sitemap.xml')).text();
const locations = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map((match) => match[1]);
report(locations.length === 13, `/sitemap.xml lists 13 pages (got ${locations.length})`);

for (const location of locations) await checkPage(location);
for (const video of videos) {
  await checkFile(`/media/videos/${video}.mp4`, 'video/mp4');
  await checkFile(`/src/assets/${video}.mp4`, 'video/mp4');
}
for (const video of videos.slice(0, 3)) {
  await checkFile(`/media/videos/${video}.en.vtt`, 'text/vtt');
}
for (const pdf of pdfs) await checkFile(`/docs/pdf/${pdf}.pdf`, 'application/pdf');
for (const path of [...internalPaths, '/no-such-page']) await checkStatus(path, 404);

console.log(failures ? `\n${failures} checks failed.` : '\nAll checks passed.');
process.exitCode = failures ? 1 : 0;
