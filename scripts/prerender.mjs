// Renders every route to static HTML after `vite build`, and writes the sitemap.
// Each page is written as <path>.html so Workers Static Assets serves it at
// /<path> without a trailing slash; the home page is index.html and the
// not-found page is 404.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const serverDir = join(root, 'dist-server');
const { render, routes, notFoundRoute, headTags, htmlLang, pageUrl } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href);

const template = await readFile(join(dist, 'index.html'), 'utf8');
for (const part of ['<html lang="en">', '<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(part)) throw new Error(`dist/index.html is missing ${part}`);
}

async function write(route, file) {
  const html = template
    .replace('<html lang="en">', `<html lang="${htmlLang(route.path)}">`)
    .replace('<!--app-head-->', headTags(route))
    .replace('<!--app-html-->', render(route.path));
  const out = join(dist, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log(`prerendered ${route.path} -> dist/${file}`);
}

for (const route of routes) {
  await write(route, route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`);
}
await write(notFoundRoute, '404.html');

const urls = routes.filter((r) => !r.noindex).map((r) =>
  `  <url><loc>${pageUrl(r.path)}</loc>${r.updated ? `<lastmod>${r.updated}</lastmod>` : ''}</url>`);
await writeFile(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`wrote dist/sitemap.xml with ${urls.length} URLs`);

await rm(serverDir, { recursive: true, force: true });
