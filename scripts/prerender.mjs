import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { seoRoutes } from '../src/data/seoRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrOutDir = path.join(rootDir, '.ssr-tmp');

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaByAttr(html, attr, key, content) {
  const escaped = escapeHtmlAttr(content);
  const re = new RegExp(`<meta\\s+[^>]*${attr}="${key}"[^>]*>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${escaped}" />`;
  if (re.test(html)) {
    return html.replace(re, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function injectHeadAndBody(template, renderedHtml, seo) {
  let out = template;

  if (seo) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(seo.title)}</title>`);
    out = replaceMetaByAttr(out, 'name', 'description', seo.description);
    out = replaceMetaByAttr(out, 'name', 'robots', seo.robots);
    out = replaceMetaByAttr(out, 'property', 'og:type', seo.ogType);
    out = replaceMetaByAttr(out, 'property', 'og:site_name', seo.siteName);
    out = replaceMetaByAttr(out, 'property', 'og:locale', seo.locale);
    out = replaceMetaByAttr(out, 'property', 'og:title', seo.title);
    out = replaceMetaByAttr(out, 'property', 'og:description', seo.description);
    out = replaceMetaByAttr(out, 'property', 'og:image', seo.ogImageUrl);
    out = replaceMetaByAttr(out, 'property', 'og:image:alt', seo.ogImageAlt);
    out = replaceMetaByAttr(out, 'name', 'twitter:card', 'summary_large_image');
    out = replaceMetaByAttr(out, 'name', 'twitter:title', seo.title);
    out = replaceMetaByAttr(out, 'name', 'twitter:description', seo.description);
    out = replaceMetaByAttr(out, 'name', 'twitter:image', seo.ogImageUrl);
    out = replaceMetaByAttr(out, 'name', 'twitter:image:alt', seo.ogImageAlt);

    if (seo.noindex || !seo.canonicalUrl) {
      out = out.replace(/\s*<link\s+rel="canonical"[^>]*>/i, '');
      out = out.replace(/\s*<meta\s+property="og:url"[^>]*>/i, '');
    } else {
      const canonicalTag = `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`;
      if (/<link\s+rel="canonical"[^>]*>/i.test(out)) {
        out = out.replace(/<link\s+rel="canonical"[^>]*>/i, canonicalTag);
      } else {
        out = out.replace('</head>', `    ${canonicalTag}\n  </head>`);
      }
      out = replaceMetaByAttr(out, 'property', 'og:url', seo.canonicalUrl);
    }

    const safeJson = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
    const jsonLdTag = `<script id="aaranya-spa-jsonld" type="application/ld+json">${safeJson}</script>`;
    if (/<script\s+id="aaranya-spa-jsonld"[^>]*>[\s\S]*?<\/script>/i.test(out)) {
      out = out.replace(/<script\s+id="aaranya-spa-jsonld"[^>]*>[\s\S]*?<\/script>/i, jsonLdTag);
    } else {
      out = out.replace('</head>', `    ${jsonLdTag}\n  </head>`);
    }
  }

  out = out.replace('<div id="root"></div>', `<div id="root">${renderedHtml}</div>`);
  return out;
}

async function run() {
  console.log('1/3 Building SSR bundle for static prerendering...');
  execSync('npx vite build --ssr src/entry-server.jsx --outDir .ssr-tmp', {
    cwd: rootDir,
    stdio: 'inherit',
  });

  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const serverEntryPath = path.join(ssrOutDir, 'entry-server.js');
  const { renderRoute } = await import(pathToFileURL(serverEntryPath).href);

  console.log(`2/3 Prerendering ${seoRoutes.length} canonical routes + 404.html...`);
  for (const route of seoRoutes) {
    const normalized = route.path === '/' ? '/' : route.path.replace(/\/+$/, '');
    const { html, seo } = renderRoute(normalized);
    if (!seo) {
      throw new Error(`Missing <Seo> metadata during prerender for route: ${normalized}`);
    }
    const finalHtml = injectHeadAndBody(template, html, seo);
    const outFile =
      normalized === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, normalized.replace(/^\/+/, ''), 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, finalHtml, 'utf8');
  }

  // Generate true 404.html (served with HTTP 404 on Vercel instead of Soft 404!)
  const notFound = renderRoute('/__404__');
  const notFoundHtml = injectHeadAndBody(template, notFound.html, notFound.seo);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  console.log('3/3 Cleaning temporary SSR directory...');
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.log(`Prerendered ${seoRoutes.length} canonical HTML pages + dist/404.html successfully.`);
}

run().catch((err) => {
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
  console.error(err);
  process.exit(1);
});
