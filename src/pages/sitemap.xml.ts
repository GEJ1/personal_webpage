// Sitemap con las dos versiones de idioma vinculadas entre sí
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const en = new URL('/', site).href;
  const es = new URL('/es/', site).href;
  const today = new Date().toISOString().slice(0, 10);
  const alternates = `
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${es}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${en}</loc><lastmod>${today}</lastmod>${alternates}
  </url>
  <url><loc>${es}</loc><lastmod>${today}</lastmod>${alternates}
  </url>
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
