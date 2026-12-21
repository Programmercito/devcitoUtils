import type { APIRoute } from 'astro';
import { canonicalUrl } from '../utils/seo.mjs';

const toolPages = Object.keys(import.meta.glob('./tools/*.astro'))
  .map((path) => `/tools/${path.slice('./tools/'.length, -'.astro'.length)}`)
  .sort();

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Astro site is required to generate the sitemap.');

  const urls = ['/', ...toolPages]
    .map((path) => canonicalUrl(site, path))
    .map((url) => {
      const english = url.replace(/&/g, '&amp;');
      const spanish = `${url}?lang=es`.replace(/&/g, '&amp;');
      return `  <url>\n    <loc>${english}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${url === canonicalUrl(site, '/') ? '1.0' : '0.8'}</priority>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"${english}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"${spanish}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"${english}\"/>\n  </url>`;
    })
    .join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
