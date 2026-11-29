import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('public/og', { recursive: true });
const cards = {
  default: ['Know what breaks', 'before it breaks.', 'Kubernetes blast radius, SPOF detection & risk ranking'],
  'blast-radius': ['Kubernetes', 'Blast Radius Analysis', 'Dependency cascade, criticality score, failure simulation'],
  'spof-detection': ['Kubernetes', 'SPOF Detection', 'Articulation points, single replicas, missing PDB & HPA'],
  topology: ['Kubernetes', 'Topology Visualization', 'Five live views. Export PNG, SVG, JSON, CSV'],
  'risk-ranking': ['Kubernetes', 'Namespace Risk Ranking', 'Worst-case scoring with named findings'],
};
const esc = (s) => s.replace(/&/g, '&amp;');
for (const [k, [a, b, c]] of Object.entries(cards)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f8cff"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>
  <radialGradient id="r" cx="75%" cy="0%" r="80%"><stop offset="0" stop-color="#4f8cff" stop-opacity=".35"/><stop offset="1" stop-color="#0b1020" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="#0b1020"/><rect width="1200" height="630" fill="url(#r)"/>
  <rect x="80" y="90" width="64" height="64" rx="16" fill="url(#g)"/>
  <text x="164" y="136" font-family="Helvetica, Arial, sans-serif" font-size="38" font-weight="700" fill="#e8ecf8">Kubilitics</text>
  <text x="80" y="330" font-family="Helvetica, Arial, sans-serif" font-size="76" font-weight="800" fill="#e8ecf8">${esc(a)}</text>
  <text x="80" y="420" font-family="Helvetica, Arial, sans-serif" font-size="76" font-weight="800" fill="url(#g)">${esc(b)}</text>
  <text x="80" y="500" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="#9aa6c7">${esc(c)}</text>
  <text x="80" y="570" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#9aa6c7">kubilitics.com · Open source · Apache-2.0</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`public/og/${k}.png`);
}
console.log('og images generated');
