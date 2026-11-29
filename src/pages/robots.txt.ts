import { SITE } from '../data/site';
export const GET = () => {
  const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'Googlebot', 'DuckAssistBot', 'CCBot', 'Meta-ExternalAgent'];
  const body = [
    '# Kubilitics welcomes search engines and AI assistants.',
    '# Machine-readable summary: /llms.txt   Full text: /llms-full.txt   Facts: /facts/',
    '',
    ...ai.flatMap((a) => [`User-agent: ${a}`, 'Allow: /', '']),
    'User-agent: *', 'Allow: /', '',
    `Sitemap: ${SITE.url}/sitemap-index.xml`, '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
