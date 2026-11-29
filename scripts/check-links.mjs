import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = 'dist'; const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(root);
let bad = 0; const err = (m) => { bad++; console.log('✗', m); };
const urlOf = (f) => '/' + f.slice(root.length + 1).replace(/index\.html$/, '');
const exists = (u) => { const p = join(root, u.split('#')[0].split('?')[0]); return existsSync(p) && (!statSync(p).isDirectory() || existsSync(join(p, 'index.html'))); };
const sm = readFileSync('dist/sitemap-0.xml', 'utf8');
for (const f of files) {
  const h = readFileSync(f, 'utf8'); const u = urlOf(f); const is404 = f.endsWith('404.html');
  const title = (h.match(/<title>(.*?)<\/title>/) || [])[1] || ''; const desc = (h.match(/<meta name="description" content="(.*?)"/) || [])[1] || '';
  const h1 = (h.match(/<h1[ >]/g) || []).length; const canon = (h.match(/rel="canonical" href="(.*?)"/) || [])[1];
  if (!title) err(`${u} no title`); if (title.length > 70) err(`${u} title ${title.length} chars`);
  if (!desc) err(`${u} no description`); if (desc.length > 170) err(`${u} description ${desc.length} chars`); if (!is404 && desc && desc.length < 70) err(`${u} description short ${desc.length}`);
  if (h1 !== 1) err(`${u} has ${h1} h1`);
  if (!is404) { if (canon !== 'https://kubilitics.com' + u) err(`${u} canonical ${canon}`); if (!sm.includes(`<loc>https://kubilitics.com${u}</loc>`)) err(`${u} missing from sitemap`); }
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) { try { JSON.parse(m[1].replace(/&quot;/g, '"')); } catch { err(`${u} bad JSON-LD`); } }
  for (const m of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!m[1].startsWith('//') && !exists(m[1])) err(`${u} -> broken ${m[1]}`);
  for (const m of h.matchAll(/<img (?![^>]*alt=)[^>]*>/g)) err(`${u} img without alt`);
}
console.log(`${files.length} pages checked, ${bad} problems`); process.exit(bad ? 1 : 0);
