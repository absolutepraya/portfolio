import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Written at build time so <lastmod> always matches the deployed build.
const lastmod = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://abhipraya.dev/</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
`;

writeFileSync(join(import.meta.dirname, '..', 'dist', 'sitemap.xml'), xml);
console.log(`sitemap.xml written (lastmod ${lastmod})`);
