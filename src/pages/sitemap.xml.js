// Sitemap for all published pages. Not in the original plan, but the
// published branch has a sitemap.xml that robots.txt points at, so we keep
// producing it (Jekyll previously generated it).
import { getCollection } from 'astro:content';
import { entryUrl } from '../lib/collections';

const SITE = new URL('https://www.lockhartnuke.watch');

function entry(path, lastmod) {
  return `  <url>\n    <loc>${new URL(path, SITE).href}</loc>\n    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>\n  </url>`;
}

export async function GET() {
  const projects = await getCollection('projects');
  const updates = (await getCollection('updates')).filter((e) => !e.data.draft);
  const topics = await getCollection('topics');
  const archive = await getCollection('archive');
  const now = new Date();

  const urls = [
    entry('/', now),
    entry('/about/', now),
    ...projects.flatMap((p) => [
      entry(`/${p.id}/`, now),
      entry(`/${p.id}/updates/`, now),
      entry(`/${p.id}/topics/`, now),
      entry(`/${p.id}/archive/`, now),
    ]),
    ...archive.map((e) => entry(entryUrl(e), e.data.date ?? now)),
    ...topics.map((e) => entry(entryUrl(e), e.data.date ?? now)),
    ...updates.map((e) => entry(entryUrl(e), e.data.date ?? now)),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join(
    '\n',
  )}\n</urlset>\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
