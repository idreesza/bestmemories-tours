import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distPublic = path.join(root, 'dist', 'public');
const ssrEntry = path.join(root, 'dist', 'ssr', 'entry-server.js');

const { render, seoRoutes, notFoundRoute, buildSchema, BUSINESS } = await import(ssrEntry);

const template = fs.readFileSync(path.join(distPublic, 'index.html'), 'utf-8');

const HEAD_START = '<!-- seo:head:start -->';
const HEAD_END = '<!-- seo:head:end -->';

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const OG_LOCALES = {
  en: 'en_US',
  ar: 'ar_JO',
  fr: 'fr_FR',
  es: 'es_ES',
  zh: 'zh_CN',
  it: 'it_IT',
  pt: 'pt_PT',
};

function buildHead(route) {
  const B = BUSINESS.domain;
  const canonical = route.path === '/' ? `${B}/` : `${B}${route.path}`;
  const image = `${B}${route.image}`;
  const robots = route.noindex ? '<meta name="robots" content="noindex, nofollow" />' : '<meta name="robots" content="index, follow" />';
  const schema = JSON.stringify(buildSchema(route));
  const locale = OG_LOCALES[route.lang] ?? OG_LOCALES.en;
  let hreflangTags = '';
  if (route.hreflang) {
    const tagFor = (lang, hrefPath) => {
      const url = hrefPath === '/' ? `${B}/` : `${B}${hrefPath}`;
      return `\n    <link rel="alternate" hreflang="${lang}" href="${url}" />`;
    };
    hreflangTags = Object.entries(route.hreflang)
      .map(([lang, hrefPath]) => tagFor(lang, hrefPath))
      .join('');
    const enPath = route.hreflang.en;
    if (enPath !== undefined) {
      hreflangTags += tagFor('x-default', enPath);
    }
  }
  return `${HEAD_START}
    <title>${esc(route.title)}</title>
    <meta name="description" content="${esc(route.description)}" />
    <link rel="canonical" href="${canonical}" />${hreflangTags}
    ${robots}
    <meta name="author" content="${esc(BUSINESS.name)}" />
    <meta property="og:site_name" content="${esc(BUSINESS.shortName)}" />
    <meta property="og:title" content="${esc(route.title)}" />
    <meta property="og:description" content="${esc(route.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${locale}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(route.title)}" />
    <meta name="twitter:description" content="${esc(route.description)}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${schema}</script>
    ${HEAD_END}`;
}

function renderPage(route, urlOverride) {
  const url = urlOverride ?? route.path;
  const appHtml = render(url);
  const startIdx = template.indexOf(HEAD_START);
  const endIdx = template.indexOf(HEAD_END) + HEAD_END.length;
  if (startIdx === -1 || endIdx < HEAD_END.length) {
    throw new Error('SEO head markers not found in built index.html');
  }
  let html = template.slice(0, startIdx) + buildHead(route) + template.slice(endIdx);
  if (route.lang && route.lang !== 'en') {
    const dir = route.lang === 'ar' ? 'rtl' : 'ltr';
    html = html.replace('<html lang="en" dir="ltr">', `<html lang="${route.lang}" dir="${dir}">`);
  }
  const ROOT_PLACEHOLDER = '<div id="root"></div>';
  if (!html.includes(ROOT_PLACEHOLDER)) {
    throw new Error('Root placeholder <div id="root"></div> not found in built index.html');
  }
  html = html.replace(ROOT_PLACEHOLDER, `<div id="root">${appHtml}</div>`);
  return html;
}

let count = 0;
for (const route of seoRoutes) {
  const html = renderPage(route);
  const outDir = route.path === '/' ? distPublic : path.join(distPublic, route.path.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  count++;
  console.log(`prerendered ${route.path}`);
}

// Real 404 page (served with HTTP 404 by the production server)
fs.writeFileSync(path.join(distPublic, '404.html'), renderPage(notFoundRoute, '/__not_found__'));
console.log('prerendered /404.html');

// Auto-generated sitemap (indexable routes only)
const today = new Date().toISOString().slice(0, 10);
const urls = seoRoutes
  .filter((r) => !r.noindex)
  .map((r) => {
    const loc = r.path === '/' ? `${BUSINESS.domain}/` : `${BUSINESS.domain}${r.path}`;
    return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`;
  })
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
fs.writeFileSync(path.join(distPublic, 'sitemap.xml'), sitemap);
console.log(`sitemap.xml written (${count} pages prerendered)`);
