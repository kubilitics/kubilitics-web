// Run AFTER deploying. Tells Bing, Yandex and other IndexNow engines about every URL in the sitemap.
// Usage: node scripts/indexnow.mjs            (dry run, prints URLs)
//        node scripts/indexnow.mjs --send     (submits)
import { readFileSync } from 'node:fs';
const key = 'a8f3c1d27b4e4f09b6d5e2c1a7f90b3d';
const urls = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
console.log(urls.length, 'URLs');
if (!process.argv.includes('--send')) { console.log(urls.join('\n')); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ host: 'kubilitics.com', key, keyLocation: `https://kubilitics.com/${key}.txt`, urlList: urls }),
});
console.log('IndexNow response:', r.status, r.statusText);
