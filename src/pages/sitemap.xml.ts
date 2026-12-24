import type { APIRoute } from 'astro';
import { canonicalUrl } from '../utils/seo.mjs';

const toolPages = Object.keys(import.meta.glob('./tools/*.astro'))
  .map((path) => `/tools/${path.slice('./tools/'.length, -'.astro'.length)}`)
  .sort();
const trustPages = ['/about', '/contact', '/privacy'];

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Astro site is required to generate the sitemap.');

  const englishHome = canonicalUrl(site, '/').replace(/&/g, '&amp;');
  const spanishHome = canonicalUrl(site, '/es/').replace(/&/g, '&amp;');
  const entries = [
    `  <url>\n    <loc>${englishHome}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"${englishHome}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"${spanishHome}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"${englishHome}\"/>\n  </url>`,
    ...trustPages.map((path) => {
      const english = canonicalUrl(site, path);
      const spanish = canonicalUrl(site, `/es${path}/`);
      return `  <url>\n    <loc>${english}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"${english}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"${spanish}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"${english}\"/>\n  </url>`;
    }),
    ...toolPages.map((path) => {
      const slug = path.replace('/tools/', '').replace(/\/$/, '');
      const english = canonicalUrl(site, `/tools/${slug}/`).replace(/&/g, '&amp;');
      const spanish = canonicalUrl(site, `/es/tools/${slug}/`).replace(/&/g, '&amp;');
      return `  <url>\n    <loc>${english}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"${english}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"${spanish}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"${english}\"/>\n  </url>`;
    }),
  ].join('\n');

  const spanishEntries = [
    `  <url>\n    <loc>${spanishHome}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"${englishHome}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"${spanishHome}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"${englishHome}\"/>\n  </url>`,
    ...trustPages.map((path) => {
      const english = canonicalUrl(site, path);
      const spanish = canonicalUrl(site, `/es${path}/`);
      return `  <url>\n    <loc>${spanish}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"${english}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"${spanish}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"${english}\"/>\n  </url>`;
    }),
    ...toolPages.map((path) => {
      const slug = path.replace('/tools/', '').replace(/\/$/, '');
      const english = canonicalUrl(site, `/tools/${slug}/`).replace(/&/g, '&amp;');
      const spanish = canonicalUrl(site, `/es/tools/${slug}/`).replace(/&/g, '&amp;');
      return `  <url>\n    <loc>${spanish}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"${english}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"es\" href=\"${spanish}\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"${english}\"/>\n  </url>`;
    }),
  ]
    .join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}${spanishEntries ? `\n${spanishEntries}` : ''}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
