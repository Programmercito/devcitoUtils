import { after, before, test } from 'node:test';
import { strict as assert } from 'node:assert';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { canonicalUrl } from '../src/utils/seo.mjs';

const site = new URL('https://tools.devcito.org/');
let output;

before(() => {
  output = mkdtempSync(join(tmpdir(), 'devcito-seo-test-'));
  const build = spawnSync(process.execPath, [
    resolve('node_modules', 'astro', 'bin', 'astro.mjs'),
    'build',
    '--outDir',
    output,
  ], { encoding: 'utf8', timeout: 120000 });
  assert.equal(build.status, 0, `Build failed:\n${build.stdout}\n${build.stderr}`);
});

after(() => {
  if (output) rmSync(output, { recursive: true, force: true });
});

test('canonical URLs use the configured origin and exclude query strings and fragments', () => {
  assert.equal(canonicalUrl(site, '/tools/base64?x=1#test'), 'https://tools.devcito.org/tools/base64/');
  assert.equal(canonicalUrl(site, '/tools/base64/index.html'), 'https://tools.devcito.org/tools/base64/');
  assert.equal(canonicalUrl(site, '/'), site.href);
});

test('every tool has a complete English explanation', () => {
  const slugs = readdirSync(resolve('src', 'pages', 'tools'))
    .filter((name) => name.endsWith('.astro'))
    .map((name) => name.slice(0, -'.astro'.length));
  const english = readFileSync(resolve('src', 'i18n', 'tool-content-en.ts'), 'utf8');
  for (const slug of slugs) {
    const keyPattern = new RegExp(`(?:['"])?${slug}(?:['"])?\\s*:`, 'g');
    assert.match(english, keyPattern, `Missing English explanation: ${slug}`);
  }
});

test('sitemap, robots and deployment files cover the generated pages', () => {
  const slugs = readdirSync(resolve('src', 'pages', 'tools'))
    .filter((name) => name.endsWith('.astro'))
    .map((name) => name.slice(0, -'.astro'.length))
    .sort();
  const urls = [
    site.href,
    ...['about', 'contact', 'privacy'].map((slug) => new URL(`${slug}/`, site).href),
    ...slugs.map((slug) => new URL(`tools/${slug}/`, site).href),
  ];
  const expectedSpanishUrls = [
    new URL('es/', site).href,
    ...['about', 'contact', 'privacy'].map((slug) => new URL(`es/${slug}/`, site).href),
    ...slugs.map((slug) => new URL(`es/tools/${slug}/`, site).href),
  ];
  const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8');
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
    [...urls, ...expectedSpanishUrls],
  );
  assert.match(sitemap, /<urlset[^>]*xmlns:xhtml=/);
  assert.match(sitemap, /hreflang="es"/);
  assert.match(sitemap, /hreflang="en"/);
  assert.match(sitemap, /hreflang="x-default"/);
  assert.match(readFileSync(join(output, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/tools\.devcito\.org\/sitemap\.xml/);
  assert.equal(readFileSync(join(output, 'CNAME'), 'utf8').trim(), site.hostname);
  assert.ok(readFileSync(join(output, '.nojekyll')));

  const png = readFileSync(join(output, 'social-card.png'));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
});

test('every page emits consistent metadata and valid structured data', () => {
  const slugs = readdirSync(resolve('src', 'pages', 'tools'))
    .filter((name) => name.endsWith('.astro'))
    .map((name) => name.slice(0, -'.astro'.length));
  const trustPages = ['about/', 'contact/', 'privacy/'];
  const pages = [
    '',
    'es/',
    ...trustPages,
    ...trustPages.map((page) => `es/${page}`),
    ...slugs.map((slug) => `tools/${slug}/`),
    ...slugs.map((slug) => `es/tools/${slug}/`),
  ];
  const titles = new Set();
  const descriptions = new Set();

  for (const page of pages) {
    const html = readFileSync(join(output, page, 'index.html'), 'utf8');
    const url = new URL(page, site).href;
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title, `Missing title: ${page}`);
    assert.ok(description, `Missing description: ${page}`);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `Expected one H1: ${page}`);
    assert.match(html, page.startsWith('es/') ? /<html lang="es"/ : /<html lang="en"/, page);
    assert.match(html, /<meta name="robots" content="index, follow">/, page);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`), page);
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1, page);
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`), page);
    assert.ok(html.includes(`<meta property="og:title" content="${title}">`), page);
    assert.ok(html.includes(`<meta property="og:description" content="${description}">`), page);
    assert.ok(html.includes(`<meta property="twitter:card" content="summary_large_image">`), page);
    assert.ok(html.includes(`<meta property="og:image" content="${site.href}social-card.png">`), page);
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(json, `Missing JSON-LD: ${page}`);
    const graph = JSON.parse(json)['@graph'];
    assert.ok(graph.some((item) => item['@type'] === 'WebSite' && item.url === site.href), page);
    assert.ok(graph.some((item) => item['@type'] === 'WebPage' && item.url === url), page);
    if (page.startsWith('tools/') || page.startsWith('es/tools/')) {
      assert.ok(graph.some((item) => item['@type'] === 'WebApplication' && item.url === url), page);
      assert.ok(graph.some((item) => item['@type'] === 'BreadcrumbList' && item.itemListElement[1].item === url), page);
      assert.match(html, page.startsWith('es/') ? /aria-label="Ruta de navegación"/ : /aria-label="Breadcrumb"/);
    } else {
      const prefix = page === 'es/' ? '/es/tools/' : '/tools/';
      for (const slug of slugs) {
        if (page === '' || page === 'es/') {
          assert.ok(html.includes(`href="${prefix}${slug}/"`), `${page}: missing ${prefix}${slug}/`);
        }
      }
      for (const path of trustPages) {
        assert.ok(html.includes(`href="${page.startsWith('es/') ? '/es/' : '/'}${path}`), `${page}: missing trust link ${path}`);
      }
      if (page === '') {
        for (const url of ['https://themes.devcito.org', 'https://switch.devcito.org']) {
          assert.match(html, new RegExp(`<a href="${url.replaceAll('.', '\\.')}"[^>]*target="_blank"[^>]*rel="noopener noreferrer"`));
        }
      }
    }
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
});
