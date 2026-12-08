import type { MetadataRoute } from 'next';
import { getSiteData } from '../lib/server';
import { SITE_URL, projectSlug } from '../lib/seo';
import { ZONES } from '../lib/zones';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getSiteData();
  const now = new Date();
  const fixed = [
    { path: '/', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/projects', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/blog', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'yearly' as const },
    { path: '/privacidad', priority: 0.2, changeFrequency: 'yearly' as const },
    { path: '/terminos', priority: 0.2, changeFrequency: 'yearly' as const },
  ];
  return [
    ...fixed.map((f) => ({ url: `${SITE_URL}${f.path}`, lastModified: now, changeFrequency: f.changeFrequency, priority: f.priority })),
    ...data.services.filter(Boolean).flatMap((s) => [
      { url: `${SITE_URL}/services/${projectSlug(s.title)}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 },
      ...ZONES.map((z) => ({ url: `${SITE_URL}/services/${projectSlug(s.title)}/${z.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ]),
    ...data.projects.filter(Boolean).map((p) => ({ url: `${SITE_URL}/projects/${projectSlug(p.title)}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...data.blogPosts.filter((b) => b && b.id != null).map((b) => ({ url: `${SITE_URL}/blog/${b.id}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
}
