import type { APIRoute } from 'astro';

/** Ouvert à tous les robots, y compris les agents IA : le site est fait pour être lu. */
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *
Allow: /

Sitemap: ${new URL('sitemap-index.xml', site).href}
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
