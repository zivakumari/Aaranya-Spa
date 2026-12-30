import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seoRoutes, SITE_URL } from '../src/data/seoRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outPath = path.join(rootDir, 'public', 'sitemap.xml');

const seen = new Set();
const entries = [];

for (const route of seoRoutes) {
  if (route.noindex) continue;
  if (!route.path || !route.path.startsWith('/')) {
    throw new Error(`Invalid route path in seoRoutes.js: ${route.path}`);
  }
  const normalized = route.path === '/' ? '/' : route.path.replace(/\/+$/, '');
  if (seen.has(normalized)) {
    throw new Error(`Duplicate route detected in seoRoutes.js: ${normalized}`);
  }
  seen.add(normalized);

  const loc = `${SITE_URL}${normalized}`;
  entries.push(
    [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${route.lastmod}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      '  </url>',
    ].join('\n')
  );
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${entries.length} canonical URLs -> ${outPath}`);
