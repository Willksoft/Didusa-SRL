import type { Metadata } from 'next';
import type { SiteData } from './siteData';
import { slugify } from '../utils';

export const SITE_URL = 'https://www.didusasrl.com';
export const SITE_NAME = 'Didusa SRL';
/** Tarjeta de marca de 1200×630 que se ve al compartir el enlace en WhatsApp, LinkedIn, etc. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og.png`;
export const OG_ALT = 'Didusa SRL: aire acondicionado, ductos y HVAC en Punta Cana, República Dominicana';
export const ogImage = (url: string) => (url === DEFAULT_OG_IMAGE ? { url, width: 1200, height: 630, alt: OG_ALT, type: 'image/png' } : { url });

const MESES: Record<string, string> = { enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06', julio: '07', agosto: '08', septiembre: '09', setiembre: '09', octubre: '10', noviembre: '11', diciembre: '12' };

/** Convierte "12 de Agosto, 2024" en "2024-08-12", que es el formato que exige schema.org. Devuelve undefined si no se entiende. */
export function isoDate(text?: string): string | undefined {
  const m = (text || '').toLowerCase().match(/(\d{1,2})\s+de\s+([a-záéíóú]+),?\s+(\d{4})/);
  if (!m || !MESES[m[2]]) return undefined;
  return `${m[3]}-${MESES[m[2]]}-${m[1].padStart(2, '0')}`;
}

export const projectSlug = (title: string) => slugify(title);

export function pageMeta(opts: { title: string; description: string; path: string; image?: string; type?: 'website' | 'article' }): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  const image = opts.image || DEFAULT_OG_IMAGE;
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url, languages: opts.path === '/' ? { 'es-DO': url, 'en': 'https://www.didusajamaica.com/', 'x-default': 'https://www.didusajamaica.com/' } : { 'es-DO': url, 'x-default': url } },
    openGraph: { type: opts.type ?? 'website', locale: 'es_DO', siteName: SITE_NAME, url, title: opts.title, description: opts.description, images: [ogImage(image)] },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [image] },
  };
}

export function organizationJsonLd(data: SiteData) {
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
        description: 'Empresa dominicana de diseño e instalación de ductos, climatización (HVAC), aislamiento térmico, sheetrock y fontanería para hoteles, resorts, industria y comercio en República Dominicana y Jamaica.',
        email: 'info@didusasrl.com',
        telephone: '+18292088107',
        areaServed: [
          { '@type': 'Country', name: 'República Dominicana' },
          { '@type': 'Country', name: 'Jamaica' },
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
            streetAddress: 'Half Moon Shopping Village, Unidad 9 y 10, Rose Hall',
            addressLocality: 'Montego Bay',
            addressRegion: 'St. James',
            addressCountry: 'JM',
          },
        },
        knowsAbout: ['Ductos de aire acondicionado', 'Climatización HVAC', 'Aislamiento térmico', 'Sheetrock y plafones', 'Ventanas acústicas'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Servicios de Didusa SRL',
          itemListElement: data.services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.description, areaServed: 'República Dominicana' },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#web`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: 'es-DO',
        publisher: { '@id': `${SITE_URL}/#empresa` },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Inicio', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}`,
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
  zone?: { name: string; region: string; country: 'DO' | 'JM'; countryName: string },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: zone ? `${service.title} en ${zone.name}` : service.title,
    description: service.description,
    serviceType: service.title,
    image: service.image,
    url: `${SITE_URL}${path}`,
    provider: { '@id': `${SITE_URL}/#empresa` },
    areaServed: zone
      ? { '@type': 'City', name: zone.name, containedInPlace: { '@type': 'AdministrativeArea', name: zone.region }, address: { '@type': 'PostalAddress', addressCountry: zone.country } }
      : [{ '@type': 'Country', name: 'República Dominicana' }, { '@type': 'Country', name: 'Jamaica' }],
    ...(service.subcategories?.length
      ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: service.title, itemListElement: service.subcategories.map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })) } }
      : {}),
  };
}
