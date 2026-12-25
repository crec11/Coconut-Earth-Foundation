// Serves the built site locally the way GitHub Pages does: folder redirects, 404.html, byte
// ranges and the exclusions in _config.yml. Usage: yarn serve:pages [port]
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, matchesGlob, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.argv[2] ?? 4180);
const types = {
  '.avif': 'image/avif',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.vtt': 'text/vtt; charset=utf-8',
  '.webp': 'image/webp',
  '.xml': 'application/xml',
};
const config = await readFile(join(rootDir, '_config.yml'), 'utf8');
const excluded = [...config.matchAll(/^ {2}- (.+)$/gm)].map((match) => match[1]);

function isPublished(path) {
  const hidden = path.split('/').some((part) => /^[._]/.test(part));
  return (
    !hidden &&
    !excluded.some((rule) =>
      rule.endsWith('/') ? `${path}/`.startsWith(rule) : matchesGlob(path, rule),
    )
  );
}

async function findFile(path) {
  const file = resolve(rootDir, path);
  if ((file !== rootDir && !file.startsWith(rootDir + sep)) || !isPublished(path)) return null;
  const info = await stat(file).catch(() => null);
  return info && { file, size: info.size, isFolder: info.isDirectory() };
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', 'http://localhost');
    const path = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    let found = await findFile(path);

    if (found?.isFolder) {
      const index = await findFile(join(path, 'index.html'));
      if (index && path && !path.endsWith('/')) {
        response.writeHead(301, { location: `/${path}/${url.search}` }).end();
        return;
      }
      found = index;
    }

    const status = found ? 200 : 404;
    found ??= await findFile('404.html');
    if (!found) {
      response.writeHead(404).end();
      return;
    }

    const headers = {
      'accept-ranges': 'bytes',
      'content-type': types[extname(found.file)] ?? 'application/octet-stream',
    };
    const range = status === 200 && /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '');
    const start = range ? Number(range[1]) : 0;
    const end = Math.min(range && range[2] ? Number(range[2]) : Infinity, found.size - 1);

    if (range && start > end) {
      response.writeHead(416, { 'content-range': `bytes */${found.size}` }).end();
      return;
    }
    if (range) headers['content-range'] = `bytes ${start}-${end}/${found.size}`;
    headers['content-length'] = end - start + 1;
    response.writeHead(range ? 206 : status, headers);
    if (request.method === 'HEAD') {
      response.end();
      return;
    }
    const stream = createReadStream(found.file, { start, end });
    stream.on('error', () => response.destroy());
    response.on('close', () => stream.destroy());
    stream.pipe(response);
  } catch {
    if (!response.headersSent) response.writeHead(400);
    response.end();
  }
});

server.listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));
