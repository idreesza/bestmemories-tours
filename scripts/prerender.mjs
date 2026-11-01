import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Beasties from 'beasties';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distPublic = path.join(root, 'dist', 'public');
const ssrEntry = path.join(root, 'dist', 'ssr', 'entry-server.js');

const { render, seoRoutes, notFoundRoute, buildSchema, BUSINESS } = await import(ssrEntry);

// Remove stale route HTML left behind when a page is removed from seoRoutes.
const expectedHtml = new Set(seoRoutes.map((route) =>
  route.path === '/' ? 'index.html' : `${route.path.slice(1)}/index.html`,
));
function removeStaleRouteHtml(directory, relative = '') {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    const childRelative = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      removeStaleRouteHtml(absolute, childRelative);
    } else if (entry.name === 'index.html' && !expectedHtml.has(childRelative)) {
      fs.unlinkSync(absolute);
    }
  }
}
removeStaleRouteHtml(distPublic);

const template = fs.readFileSync(path.join(distPublic, 'index.html'), 'utf-8');
const criticalCss = new Beasties({
  path: distPublic,
  publicPath: '/',
  preload: 'swap',
  pruneSource: false,
  logLevel: 'warn',
});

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
  const robots = route.noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow" />';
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
  return addMissingImageDimensions(html);
}

const imageDimensionCache = new Map();
function readImageDimensions(file) {
  if (imageDimensionCache.has(file)) return imageDimensionCache.get(file);
  let result = null;
  try {
    const data = fs.readFileSync(file);
    if (data.toString('ascii', 0, 8) === '\x89PNG\r\n\x1a\n') {
      result = { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
    } else if (data.toString('ascii', 0, 3) === 'GIF') {
      result = { width: data.readUInt16LE(6), height: data.readUInt16LE(8) };
    } else if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = data.toString('ascii', 12, 16);
      if (chunk === 'VP8X' && data.length >= 30) {
        result = {
          width: 1 + data.readUIntLE(24, 3),
          height: 1 + data.readUIntLE(27, 3),
        };
      } else if (chunk === 'VP8L' && data.length >= 25 && data[20] === 0x2f) {
        const bits = data.readUInt32LE(21);
        result = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      } else if (chunk === 'VP8 ' && data.length >= 30) {
        result = {
          width: data.readUInt16LE(26) & 0x3fff,
          height: data.readUInt16LE(28) & 0x3fff,
        };
      }
    } else if (data[0] === 0xff && data[1] === 0xd8) {
      let offset = 2;
      while (offset + 9 < data.length) {
        if (data[offset] !== 0xff) break;
        const marker = data[offset + 1];
        const length = data.readUInt16BE(offset + 2);
        if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
          result = { height: data.readUInt16BE(offset + 5), width: data.readUInt16BE(offset + 7) };
          break;
        }
        offset += length + 2;
      }
    }
  } catch {
    result = null;
  }
  if (result && result.width > 0 && result.height > 0) imageDimensionCache.set(file, result);
  return result;
}

function addMissingImageDimensions(html) {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\bwidth=["']?\d+/i.test(tag) && /\bheight=["']?\d+/i.test(tag)) return tag;
    const src = tag.match(/\bsrc=["']([^"']+)["']/i)?.[1];
    if (!src?.startsWith('/images/')) return tag;
    const localPath = path.resolve(distPublic, `.${decodeURIComponent(src.split('?')[0])}`);
    if (!localPath.startsWith(`${path.resolve(distPublic)}${path.sep}`)) return tag;
    const size = readImageDimensions(localPath);
    if (!size) return tag;
    return tag.replace(/\s*\/?>$/, (end) => ` width="${size.width}" height="${size.height}"${end}`);
  });
}

function addHomeHeroPreloads(html, route) {
  if (route.path !== '/') return html;
  const preloads = `
    <link rel="preload" as="image" href="/images/home/hero/petra-hero.webp" imagesrcset="/images/home/hero/petra-hero-480w.webp 480w, /images/home/hero/petra-hero-768w.webp 768w, /images/home/hero/petra-hero-1280w.webp 1280w" imagesizes="100vw" fetchpriority="high" media="(min-width: 768px)" />
    <link rel="preload" as="image" href="/images/home/hero/petra-treasury-mobile.webp" imagesrcset="/images/home/hero/petra-treasury-mobile-480w.webp 480w, /images/home/hero/petra-treasury-mobile-720w.webp 720w" imagesizes="100vw" fetchpriority="high" media="(max-width: 767px)" />`;
  return html.replace(HEAD_END, `${preloads}\n    ${HEAD_END}`);
}

function deferNonCriticalStylesheets(html) {
  return html.replace(/<link\b[^>]*>/g, (tag) => {
    const href = tag.match(/\bhref="([^"]+)"/)?.[1];
    const isLocalStylesheet =
      /\brel="stylesheet"/.test(tag) &&
      href?.startsWith('/assets/') &&
      href.endsWith('.css');
    return isLocalStylesheet ? `<noscript>${tag}</noscript>` : tag;
  });
}

let count = 0;
for (const route of seoRoutes) {
  const html = addHomeHeroPreloads(renderPage(route), route);
  const htmlWithCriticalCss = deferNonCriticalStylesheets(await criticalCss.process(html));
  const outDir = route.path === '/' ? distPublic : path.join(distPublic, route.path.slice(1));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), htmlWithCriticalCss);
  count++;
  console.log(`prerendered ${route.path}`);
}

// Real 404 page (served with HTTP 404 by the production server)
const notFoundHtml = deferNonCriticalStylesheets(
  await criticalCss.process(renderPage(notFoundRoute, '/__not_found__')),
);
fs.writeFileSync(path.join(distPublic, '404.html'), notFoundHtml);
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
