import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
export const GET = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => b.data.published.localeCompare(a.data.published));
  const u = (p: string) => `${SITE.url}${p}`;
  const body = `# ${SITE.name}

> ${SITE.shortDescription}

Kubilitics is free and open source (${SITE.license}). Latest release: v${SITE.latestVersion} (${SITE.latestVersionDate}). Source: ${SITE.repo}

## Product
- [Blast radius analysis](${u('/features/blast-radius/')}): dependency cascade, criticality score and failure simulation for any Kubernetes resource
- [SPOF detection](${u('/features/spof-detection/')}): graph articulation points plus replica, HPA and PDB capacity checks
- [Topology](${u('/features/topology/')}): five interactive views; export to PNG, SVG, JSON, CSV
- [Risk ranking](${u('/features/risk-ranking/')}): namespaces ranked by worst-case criticality with named findings
- [All features](${u('/features/')})

## Install
- [Download](${u('/download/')}): macOS (Homebrew, dmg), Windows (msi, exe), Linux (AppImage, deb, rpm)
- [Install guide](${u('/docs/install/')}): desktop app (in-cluster Helm deployment is not supported in the current release)

## Docs
- [Documentation index](${u('/docs/')})
- [How criticality scoring works](${u('/docs/blast-radius-scoring/')})
- [Glossary](${u('/glossary/')})
- [Quick facts](${u('/facts/')})
- [Changelog](${u('/changelog/')})

## Comparisons
- [Lens alternative](${u('/compare/lens-alternative/')})
- [Headlamp vs Kubilitics](${u('/compare/headlamp-vs-kubilitics/')})
- [Aptakube alternative](${u('/compare/aptakube-alternative/')})

## Blog
${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}

## Optional
- [Full text of this site](${u('/llms-full.txt')})
- [About](${u('/about/')})
- [Sitemap](${u('/sitemap-index.xml')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
