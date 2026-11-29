// Single source of truth for every fact the site states about Kubilitics.
// Pages, JSON-LD, llms.txt and llms-full.txt all read from here so they never disagree.
export const SITE = {
  name: 'Kubilitics',
  url: 'https://kubilitics.com',
  tagline: 'Kubernetes blast radius, dependency and risk intelligence',
  shortDescription:
    'Kubilitics is an open-source Kubernetes platform that shows the blast radius of any resource, finds single points of failure, and ranks risk across your clusters. Desktop app and Helm in-cluster install.',
  license: 'Apache-2.0',
  repo: 'https://github.com/vellankikoti/kubilitics',
  releases: 'https://github.com/vellankikoti/kubilitics/releases/latest',
  latestVersion: '1.2.5',
  latestVersionDate: '2026-10-14',
  brewTap: 'vellankikoti/kubilitics',
  helmChart: 'oci://ghcr.io/vellankikoti/charts/kubilitics',
  sameAs: ['https://github.com/vellankikoti/kubilitics'],
  indexNowKey: 'a8f3c1d27b4e4f09b6d5e2c1a7f90b3d',
} as const;

export const NAV = [
  { href: '/features/blast-radius/', label: 'Blast radius' },
  { href: '/features/', label: 'Features' },
  { href: '/docs/', label: 'Docs' },
  { href: '/compare/', label: 'Compare' },
  { href: '/blog/', label: 'Blog' },
  { href: '/download/', label: 'Download' },
];
