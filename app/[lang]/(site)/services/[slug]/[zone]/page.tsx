import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceZoneView } from '../../../../../../components/ServiceZoneView';
import { JsonLd } from '../../../../../../components/JsonLd';
import { getSiteData, getAltSlugs } from '../../../../../../lib/server';
import { isLang, otherLang, Lang } from '../../../../../../lib/i18n/config';
import { CRUMBS, SITE_COPY } from '../../../../../../lib/i18n/meta';
import { ZONES, zoneBySlug } from '../../../../../../lib/zones';
import { pageMeta, breadcrumbJsonLd, serviceJsonLd, faqJsonLd, projectSlug } from '../../../../../../lib/seo';

type Props = { params: { lang: string; slug: string; zone: string } };

const find = async (lang: Lang, slug: string, zoneSlug: string) => {
  const data = await getSiteData(lang);
  return { data, service: data.services.find((s) => s && projectSlug(s.title) === slug), zone: zoneBySlug(zoneSlug, lang) };
};

const altPath = async (lang: Lang, slug: string, zone: string) => {
  const alt = await getAltSlugs();
  const i = alt.services[lang].indexOf(slug);
  return `/services/${i >= 0 ? alt.services[otherLang(lang)][i] : slug}/${zone}`;
};

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) return [];
  const { services } = await getSiteData(params.lang);
  return services.filter(Boolean).flatMap((s) => ZONES.map((z) => ({ slug: projectSlug(s.title), zone: z.slug })));
}

const TITLE: Record<Lang, (service: string, zone: string, country: string) => string> = {
  es: (s, z, c) => `${s} en ${z}, ${c} | Didusa SRL`,
  en: (s, z, c) => `${s} in ${z}, ${c} | Didusa SRL`,
};
const DESC: Record<Lang, (service: string, zone: string, text: string) => string> = {
  es: (s, z, t) => `${s} en ${z}: ${t}`,
  en: (s, z, t) => `${s} in ${z}: ${t}`,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const { service, zone } = await find(lang, params.slug, params.zone);
  if (!service || !zone) return { title: SITE_COPY[lang].notFoundTitle, robots: { index: false } };
  return pageMeta({
    lang,
    title: TITLE[lang](service.title, zone.name, zone.countryName),
    description: DESC[lang](service.title, zone.name, service.description).slice(0, 158),
    path: `/services/${params.slug}/${zone.slug}`,
    alt: await altPath(lang, params.slug, zone.slug),
    image: service.image,
  });
}

export default async function Page({ params }: Props) {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const { data, service, zone } = await find(lang, params.slug, params.zone);
  if (!service || !zone) notFound();
  const path = `/services/${params.slug}/${zone.slug}`;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: CRUMBS[lang].services, path: '/services' },
        { name: service.title, path: `/services/${params.slug}` },
        { name: zone.name, path },
      ], lang)} />
      <JsonLd data={serviceJsonLd(service, path, lang, zone)} />
      <JsonLd data={faqJsonLd(data.faqItems)} />
      <ServiceZoneView service={service} zone={zone} />
    </>
  );
}
