import type { MetadataRoute } from 'next';
import { getSiteData } from '../lib/server';
import { SITE_URL, projectSlug, homeCluster } from '../lib/seo';
import { ZONES } from '../lib/zones';
import { LANGS, LANG_TAG, Lang, localePath } from '../lib/i18n/config';

export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

/** Cada página aparece una vez por idioma y cada entrada enlaza a su equivalente en el otro idioma (hreflang). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [es, en] = await Promise.all([getSiteData('es'), getSiteData('en')]);
  const data: Record<Lang, typeof es> = { es, en };
  const now = new Date();
  const out: Entry[] = [];

  /** `paths[lang]` es la ruta interna de la página en cada idioma. */
  const add = (paths: Record<Lang, string>, changeFrequency: Entry['changeFrequency'], priority: number) => {
    const languages = Object.fromEntries(LANGS.map((l) => [LANG_TAG[l], `${SITE_URL}${localePath(l, paths[l])}`]));
    if (paths.es === '/' && paths.en === '/') Object.assign(languages, homeCluster.extra);
    LANGS.forEach((l) => out.push({ url: `${SITE_URL}${localePath(l, paths[l])}`, lastModified: now, changeFrequency, priority, alternates: { languages } }));
  };
  const same = (p: string): Record<Lang, string> => ({ es: p, en: p });

  add(same('/'), 'weekly', 1);
  add(same('/services'), 'monthly', 0.9);
  add(same('/projects'), 'weekly', 0.8);
  add(same('/about'), 'monthly', 0.7);
  add(same('/blog'), 'weekly', 0.7);
  add(same('/contact'), 'yearly', 0.8);
  add(same('/privacidad'), 'yearly', 0.2);
  add(same('/terminos'), 'yearly', 0.2);

  const slugs = (pick: (d: typeof es) => { title: string }[]) => LANGS.map((l) => pick(data[l]).filter(Boolean).map((x) => projectSlug(x.title)));
  const services = slugs((d) => d.services);
  services[0].forEach((_, i) => {
    const pair = (zone = ''): Record<Lang, string> => ({ es: `/services/${services[0][i]}${zone}`, en: `/services/${services[1][i]}${zone}` });
    add(pair(), 'monthly', 0.8);
    ZONES.forEach((z) => add(pair(`/${z.slug}`), 'monthly', 0.6));
  });
  const projects = slugs((d) => d.projects);
  projects[0].forEach((_, i) => add({ es: `/projects/${projects[0][i]}`, en: `/projects/${projects[1][i]}` }, 'monthly', 0.6));
  es.blogPosts.filter((b) => b && b.id != null).forEach((b) => add(same(`/blog/${b.id}`), 'monthly', 0.5));
  return out;
}
