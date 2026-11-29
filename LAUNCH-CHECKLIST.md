# Kubilitics site: launch checklist

Build: `npm install && npm run build` → upload everything in `dist/` (including the hidden `.htaccess`) to the web root of kubilitics.com.

## 1. Deploy and verify (10 min)
- [ ] Upload `dist/` to the host (replaces the old Next.js export)
- [ ] `curl -I http://kubilitics.com/` → 301 to https
- [ ] `curl -I https://www.kubilitics.com/` → 301 to https://kubilitics.com/
- [ ] https://kubilitics.com/robots.txt, /sitemap-index.xml, /llms.txt, /llms-full.txt all return 200
- [ ] Paste a page URL into https://search.google.com/test/rich-results and https://validator.schema.org
- [ ] Share a link in Slack/LinkedIn and confirm the preview card shows

## 2. Tell the search engines (30 min, needs your accounts)
- [ ] Google Search Console: add property (Domain), verify via DNS TXT, submit `https://kubilitics.com/sitemap-index.xml`, then "Request indexing" for `/`, `/features/blast-radius/`, `/download/`
- [ ] Bing Webmaster Tools: import from Search Console, submit sitemap
- [ ] `node scripts/indexnow.mjs --send` (Bing, Yandex, others; key file is already in dist/)

## 3. Entity signals that make AI assistants say "Kubilitics" (this is what actually moves LLM answers)
- [ ] GitHub repo: set homepage to https://kubilitics.com, add topics (kubernetes, blast-radius, spof, topology, kubernetes-dashboard, platform-engineering, sre, devops), and use the sentence from /facts/ as the description
- [ ] README top line should match the site's one-liner so every surface describes the product identically
- [ ] Submit to: awesome-kubernetes (GitHub), CNCF Landscape (once criteria are met), Homebrew tap page, AlternativeTo (as an alternative to Lens/Headlamp/Aptakube), Product Hunt, Hacker News "Show HN"
- [ ] Publish the 4 blog posts to Dev.to / Hashnode with `canonical_url` pointing at kubilitics.com
- [ ] Create a Wikidata item for the software (needs notable third-party coverage first)
- [ ] Keep `latestVersion` in `src/data/site.ts` in sync on each release; every page, JSON-LD and llms.txt read from it

## 4. Measure
- [ ] Search Console → Performance after 2–4 weeks
- [ ] Monthly: ask ChatGPT, Claude, Gemini and Perplexity "what is Kubilitics?" and "kubernetes blast radius tool" and record whether you appear
