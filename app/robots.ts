import type { MetadataRoute } from 'next';
import { SITE_URL } from '../lib/seo';

/** Buscadores y rastreadores de IA pueden leer todo el sitio público (excepto el panel de administración). */
const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bingbot',
  'CCBot', 'cohere-ai', 'DuckAssistBot', 'MistralAI-User', 'Meta-ExternalAgent',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin'] },
      { userAgent: AI_BOTS, allow: '/', disallow: ['/admin'] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
