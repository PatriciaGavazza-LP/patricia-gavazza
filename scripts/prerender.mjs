import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, 'dist-ssr');
const templatePath = path.resolve(distDir, 'index.html');

const template = fs.readFileSync(templatePath, 'utf-8');
const serverEntryUrl = pathToFileURL(path.resolve(ssrDir, 'entry-server.js')).href;
const { render } = await import(serverEntryUrl);

const routes = ['/', '/privacidade'];

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applySeoToHtml(baseHtml, { html, seo, jsonLd, isHome }) {
  let out = baseHtml;

  out = out.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title data-rh="true">${escapeHtmlAttr(seo.title)}</title>`
  );
  out = out.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="description" content="${escapeHtmlAttr(seo.description)}" />`
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link data-rh="true" rel="canonical" href="${escapeHtmlAttr(seo.canonical)}" />`
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:url" content="${escapeHtmlAttr(seo.canonical)}" />`
  );
  out = out.replace(
    /<meta property="og:image:alt" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`
  );
  out = out.replace(
    /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`
  );

  // Remove hero image preload on routes without Hero to prevent Lighthouse unused-preload warnings
  if (!isHome) {
    out = out.replace(/\s*<!-- Preload da imagem LCP[\s\S]*?<link rel="preload" as="image"[^>]*hero-desktop\.webp[^>]*\/>\s*/m, '\n');
  }

  const jsonLdTag = jsonLd
    ? `<script data-rh="true" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    : '';
  out = out.replace('<!--PRERENDER_JSONLD-->', jsonLdTag);
  out = out.replace('<!--PRERENDER_HTML-->', html);

  return out;
}

for (const route of routes) {
  const rendered = render(route);
  const finalHtml = applySeoToHtml(template, rendered);

  if (route === '/') {
    fs.writeFileSync(path.resolve(distDir, 'index.html'), finalHtml, 'utf-8');
    console.log('Prerendered / -> dist/index.html');
  } else {
    const cleanRoute = route.replace(/^\//, '');
    const routeDir = path.resolve(distDir, cleanRoute);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.resolve(routeDir, 'index.html'), finalHtml, 'utf-8');
    console.log(`Prerendered ${route} -> dist/${cleanRoute}/index.html`);
  }
}

try {
  fs.rmSync(ssrDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  console.log('Cleaned up dist-ssr/');
} catch {
  console.log('Note: dist-ssr/ cleanup deferred (filesystem lock).');
}
