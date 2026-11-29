// Post-build: write the final robots check and report. Kept minimal on purpose.
import { existsSync } from 'node:fs';
for (const f of ['dist/index.html', 'dist/robots.txt', 'dist/sitemap-index.xml', 'dist/llms.txt', 'dist/llms-full.txt', 'dist/404.html', 'dist/.htaccess']) {
  if (!existsSync(f)) { console.error('MISSING', f); process.exitCode = 1; }
}
console.log('postbuild ok');
