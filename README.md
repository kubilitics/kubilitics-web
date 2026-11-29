# kubilitics.com

Static, pre-rendered [Astro](https://astro.build) site for Kubilitics, deployed to GitHub Pages at https://kubilitics.com.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npm run check:links
```

- Facts (version, links, install commands) live in `src/data/site.ts`. Pages, JSON-LD, `llms.txt` and `llms-full.txt` all read from it.
- Blog posts are Markdown in `src/content/blog/`.
- Deploys on every push to `main` via `.github/workflows/deploy.yml`.
- See `LAUNCH-CHECKLIST.md` for DNS, search-engine and AI-discoverability steps.
- The previous Next.js site is preserved in `legacy/next-site/` for reference.
