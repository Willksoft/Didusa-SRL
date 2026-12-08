import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceZoneView } from '../../../../../components/ServiceZoneView';
import { JsonLd } from '../../../../../components/JsonLd';
import { getSiteData, getAltSlugs } from '../../../../../lib/server';
import { isLang, otherLang, Lang } from '../../../../../lib/i18n/config';
import { CRUMBS, SITE_COPY } from '../../../../../lib/i18n/meta';
import { pageMeta, breadcrumbJsonLd, serviceJsonLd, faqJsonLd, projectSlug } from '../../../../../lib/seo';

type Props = { params: { lang: string; slug: string } };

const find = async (lang: Lang, slug: string) => {
  const data = await getSiteData(lang);
  return { data, service: data.services.find((s) => s && projectSlug(s.title) === slug) };
};

const altPath = async (lang: Lang, slug: string) => {
  const alt = await getAltSlugs();
  const i = alt.services[lang].indexOf(slug);
  return `/services/${i >= 0 ? alt.services[otherLang(lang)][i] : slug}`;
};

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) return [];
  const { services } = await getSiteData(params.lang);
  return services.filter(Boolean).map((s) => ({ slug: projectSlug(s.title) }));
}

const TITLE: Record<Lang, (service: string) => string> = {
  es: (s) => `${s} en República Dominicana y Jamaica | Didusa SRL`,
  en: (s) => `${s} in the Dominican Republic and Jamaica | Didusa SRL`,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const { service } = await find(lang, params.slug);
  if (!service) return { title: SITE_COPY[lang].notFoundTitle, robots: { index: false } };
  return pageMeta({
    lang,
    title: TITLE[lang](service.title),
    description: service.description.slice(0, 158),
    path: `/services/${params.slug}`,
    alt: await altPath(lang, params.slug),
    image: service.image,
  });
}

export default async function Page({ params }: Props) {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const { data, service } = await find(lang, params.slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: CRUMBS[lang].services, path: '/services' }, { name: service.title, path: `/services/${params.slug}` }], lang)} />
      <JsonLd data={serviceJsonLd(service, `/services/${params.slug}`, lang)} />
      <JsonLd data={faqJsonLd(data.faqItems)} />
      <ServiceZoneView service={service} />
    </>
  );
}
