import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const GET = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => b.data.published.localeCompare(a.data.published));
  const items = posts.map((p) => `<item><title>${esc(p.data.title)}</title><link>${SITE.url}/blog/${p.id}/</link><guid>${SITE.url}/blog/${p.id}/</guid><pubDate>${new Date(p.data.published).toUTCString()}</pubDate><description>${esc(p.data.description)}</description></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Kubilitics blog</title><link>${SITE.url}/blog/</link><description>Kubernetes blast radius, SPOFs and resilience</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
