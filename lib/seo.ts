import type { Metadata } from 'next';
import type { SiteData } from './siteData';
import { slugify } from '../utils';
import { Lang, DEFAULT_LANG, SECOND_LANG, LANG_TAG, OG_LOCALE, otherLang, localePath } from './i18n/config';
import { SITE_COPY } from './i18n/meta';

export const SITE_URL = 'https://www.didusasrl.com';
export const SITE_NAME = 'Didusa SRL';
/** Web hermana (Jamaica): las dos portadas se enlazan con hreflang. */
export const SISTER_SITE = 'https://www.didusajamaica.com';
/** Tarjeta de marca de 1200×630 que se ve al compartir el enlace en WhatsApp, LinkedIn, etc. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og.png`;
/** Portadas de las dos webs (Jamaica y RD) se enlazan entre sí: grupo hreflang completo de cuatro versiones. */
const HOME_EXTRA: Record<string, string> = { 'en-JM': `${SISTER_SITE}/`, 'es-JM': `${SISTER_SITE}/es` };
const HOME_X_DEFAULT = `${SISTER_SITE}/`;
export const homeCluster = { extra: HOME_EXTRA, xDefault: HOME_X_DEFAULT };
export const OG_ALT: Record<Lang, string> = {
  es: 'Didusa SRL: aire acondicionado, ductos y HVAC en Punta Cana, República Dominicana',
  en: 'Didusa SRL: air conditioning, ductwork and HVAC in Punta Cana, Dominican Republic',
};
export const ogImage = (url: string, lang: Lang = DEFAULT_LANG) => (url === DEFAULT_OG_IMAGE ? { url, width: 1200, height: 630, alt: OG_ALT[lang], type: 'image/png' } : { url });

const MONTHS: Record<string, string> = {
  enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06', julio: '07', agosto: '08', septiembre: '09', setiembre: '09', octubre: '10', noviembre: '11', diciembre: '12',
  january: '01', february: '02', march: '03', april: '04', may_: '05', june: '06', july: '07', august: '08', september: '09', october: '10', november: '11', december: '12',
};

/** Convierte "12 de Agosto, 2024" o "August 12, 2024" en "2024-08-12", que es el formato que exige schema.org. Devuelve undefined si no se entiende. */
export function isoDate(text?: string): string | undefined {
  const t = (text || '').toLowerCase();
  const es = t.match(/(\d{1,2})\s+de\s+([a-záéíóú]+),?\s+(\d{4})/);
  if (es && MONTHS[es[2]]) return `${es[3]}-${MONTHS[es[2]]}-${es[1].padStart(2, '0')}`;
  const en = t.match(/([a-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  const key = en && (en[1] === 'may' ? 'may_' : en[1]);
  if (en && key && MONTHS[key]) return `${en[3]}-${MONTHS[key]}-${en[2].padStart(2, '0')}`;
  return undefined;
}

export const projectSlug = (title: string) => slugify(title);

/**
 * Metadatos de una página. `path` es la ruta interna en el idioma `lang`; `alt` es la ruta interna equivalente en el otro idioma
 * (solo hace falta cuando cambia, como en servicios y proyectos cuyos títulos traducidos dan otra dirección).
 */
export function pageMeta(opts: { lang: Lang; title: string; description: string; path: string; alt?: string; image?: string; type?: 'website' | 'article' }): Metadata {
  const { lang } = opts;
  const url = `${SITE_URL}${localePath(lang, opts.path)}`;
  const image = opts.image || DEFAULT_OG_IMAGE;
  const other = otherLang(lang);
  const urlOf = (l: Lang) => `${SITE_URL}${localePath(l, l === lang ? opts.path : opts.alt ?? opts.path)}`;
  const isHome = opts.path === '/' && (opts.alt ?? '/') === '/';
  const languages: Record<string, string> = {
    [LANG_TAG[DEFAULT_LANG]]: urlOf(DEFAULT_LANG),
    [LANG_TAG[SECOND_LANG]]: urlOf(SECOND_LANG),
    'x-default': isHome ? HOME_X_DEFAULT : urlOf(DEFAULT_LANG),
  };
  // Las portadas de las dos webs (RD y Jamaica) se enlazan entre sí: es el grupo hreflang completo de cuatro versiones.
  if (isHome) Object.assign(languages, HOME_EXTRA);
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: opts.type ?? 'website', locale: OG_LOCALE[lang], alternateLocale: [OG_LOCALE[other]], siteName: SITE_NAME, url,
      title: opts.title, description: opts.description, images: [ogImage(image, lang)],
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [image] },
  };
}

export function organizationJsonLd(data: SiteData, lang: Lang) {
  const c = SITE_COPY[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['HVACBusiness', 'GeneralContractor'],
        '@id': `${SITE_URL}/#empresa`,
        name: SITE_NAME,
        legalName: 'Didusa SRL',
        alternateName: ['Didusa Dominicana', 'Didusa Punta Cana'],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        image: data.heroSlides[0]?.bg || DEFAULT_OG_IMAGE,
        description: c.orgDescription,
        email: 'info@didusasrl.com',
        telephone: '+18292088107',
        areaServed: [
          { '@type': 'Country', name: c.areaDR },
          { '@type': 'Country', name: c.areaJM },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Residencial Sol Bavaro, Av. Barceló',
          addressLocality: 'Punta Cana',
          addressRegion: 'La Altagracia',
          addressCountry: 'DO',
        },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00', closes: '23:59',
        }],
        sameAs: ['https://didusajamaica.com'],
        subOrganization: {
          '@type': 'LocalBusiness',
          name: 'Didusa Jamaica',
          url: 'https://didusajamaica.com',
          telephone: '+18768263246',
          address: {
            '@type': 'PostalAddress',
            streetAddress: c.streetJM,
            addressLocality: 'Montego Bay',
            addressRegion: 'St. James',
            addressCountry: 'JM',
          },
        },
        knowsAbout: c.knowsAbout,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: c.catalogName,
          itemListElement: data.services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.description, areaServed: c.areaDR },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#web`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: [LANG_TAG[DEFAULT_LANG], LANG_TAG[SECOND_LANG]],
        publisher: { '@id': `${SITE_URL}/#empresa` },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: SITE_COPY[lang].breadcrumbHome, path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${localePath(lang, it.path)}`,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })),
  };
}

export function serviceJsonLd(
  service: { title: string; description: string; image: string; subcategories?: string[] },
  path: string,
  lang: Lang,
  zone?: { name: string; region: string; country: 'DO' | 'JM'; countryName: string },
) {
  const c = SITE_COPY[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: zone ? `${service.title} ${lang === 'es' ? 'en' : 'in'} ${zone.name}` : service.title,
    description: service.description,
    serviceType: service.title,
    image: service.image,
    url: `${SITE_URL}${localePath(lang, path)}`,
    provider: { '@id': `${SITE_URL}/#empresa` },
    areaServed: zone
      ? { '@type': 'City', name: zone.name, containedInPlace: { '@type': 'AdministrativeArea', name: zone.region }, address: { '@type': 'PostalAddress', addressCountry: zone.country } }
      : [{ '@type': 'Country', name: c.areaDR }, { '@type': 'Country', name: c.areaJM }],
    ...(service.subcategories?.length
      ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: service.title, itemListElement: service.subcategories.map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })) } }
      : {}),
  };
}
