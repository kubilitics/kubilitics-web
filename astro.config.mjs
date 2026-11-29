import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kubilitics.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({
    filter: (p) => !p.includes('/404'),
    serialize(item) { item.lastmod = new Date().toISOString(); return item; },
  })],
});
