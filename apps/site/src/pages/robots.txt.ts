import type { APIRoute } from 'astro';

// robots.txt — site haritasının adresi astro.config.mjs'teki site ayarından gelir.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
