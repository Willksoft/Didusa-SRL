import type { SiteData } from '../siteData';
import { Lang, DEFAULT_LANG } from './config';
import { ALT } from './content-alt';

const overlay = <T extends { id?: number }>(list: T[], map: Record<number, object>): T[] =>
  list.map((item, i) => {
    const m = map[item?.id ?? i + 1];
    return item && m ? ({ ...item, ...m } as T) : item;
  });

/** Devuelve el contenido del sitio en el idioma pedido. El idioma por defecto es el contenido base tal cual. */
export function localizeSiteData(data: SiteData, lang: Lang): SiteData {
  if (lang === DEFAULT_LANG) return data;
  return {
    ...data,
    services: overlay(data.services, ALT.services),
    projects: overlay(data.projects, ALT.projects),
    blogPosts: overlay(data.blogPosts, ALT.blogPosts),
    faqItems: overlay(data.faqItems, ALT.faqItems),
    testimonials: overlay(data.testimonials, ALT.testimonials),
    heroSlides: overlay(data.heroSlides, ALT.heroSlides),
    heroFeatures: overlay(data.heroFeatures, ALT.heroFeatures),
    pageHeaders: Object.fromEntries(
      Object.entries(data.pageHeaders).map(([k, v]) => {
        const o = ALT.pageHeaders[k as keyof typeof ALT.pageHeaders];
        return [k, o && o.subtitle ? { ...v, title: o.title, subtitle: o.subtitle } : v];
      }),
    ) as SiteData['pageHeaders'],
  };
}
