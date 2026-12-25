// Après le build : écrit le plan du site à partir des pages réellement créées.
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://radhwentrabelsi.github.io';
const DIST = new URL('../dist/portfolio/', import.meta.url);

const { routes } = JSON.parse(readFileSync(new URL('prerendered-routes.json', DIST), 'utf8'));
const urls = Object.keys(routes)
  .filter((route) => route !== '/404')
  .sort()
  // GitHub Pages sert chaque page avec une barre finale.
  .map((route) => `  <url><loc>${SITE}${route.replace(/([^/])$/, '$1/')}</loc></url>`);

writeFileSync(
  new URL('browser/sitemap.xml', DIST),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`Plan du site : ${urls.length} pages`);
