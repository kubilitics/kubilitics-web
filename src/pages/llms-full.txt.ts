import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
export const GET = async () => {
  const posts = (await getCollection('blog')).sort((a, b) => b.data.published.localeCompare(a.data.published));
  const body = `# ${SITE.name}: full reference

${SITE.shortDescription}

## Quick facts
- Name: ${SITE.name}
- Website: ${SITE.url}
- Source: ${SITE.repo}
- License: ${SITE.license}
- Latest release: v${SITE.latestVersion} (${SITE.latestVersionDate})
- Platforms: desktop app; macOS tested, Windows and Linux installers published but not yet validated. In-cluster Helm deployment and the web app are not supported in the current release.
- Experimental (off by default): blast radius, SPOF detection, risk ranking and the Insights section
- Homebrew: brew tap ${SITE.brewTap} && brew install --cask kubilitics
- Helm: not supported in the current release
- Price: free

## What it does
- Blast radius: for any resource, shows the cascade of dependent resources, services and namespaces, a 0-100 criticality score (low <20, medium 20-44, high 45-69, critical 70+) and a Simulate Failure mode.
- Criticality: sub-scores for resilience, exposure, recovery and impact combined as an FMEA-style Risk Priority Number with a geometric mean. Occurrence=(100-Resilience)/100, Detection=(100-Recovery)/100, Severity=(Impact*0.6+Exposure*0.4)/100, Criticality=cbrt(Severity*Occurrence*Detection)*100.
- SPOF detection: articulation points (Tarjan) in the dependency graph plus capacity checks for single replicas without HPA or PodDisruptionBudget. DaemonSet pods are excluded. Each finding has a reason and remediation.
- Topology: five views (cluster, namespace, workload, resource-centric, RBAC); export PNG, SVG, JSON, CSV.
- Risk ranking: namespaces ranked by the maximum criticality score of their resources, with SPOF, PDB and HPA signals and named findings.
- Dependency graph edges: owner references, Service selectors, ConfigMap, Secret and PVC usage, PV and StorageClass bindings, NetworkPolicy selectors, Pod-to-Node scheduling.
- Also: multi-cluster management through kubeconfig (Docker Desktop, EKS, AKS, GKE, k3s, kind, Minikube, Rancher/RKE2), 70+ resource types, AI assistant, kcli, in-app terminal, OIDC/SAML SSO, RBAC roles, audit logging.

## Comparisons (from public documentation; may change)
- Lens: desktop application with its own license terms. Kubilitics is Apache-2.0 and adds blast radius and SPOF analysis.
- Headlamp: Apache-2.0, extensible with plugins, desktop and in-cluster. Kubilitics focuses on built-in analysis.
- Aptakube: commercial desktop app. Kubilitics is free and open source.

${posts.map((p) => `## ${p.data.title}\nURL: ${SITE.url}/blog/${p.id}/\n\n${p.body}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
