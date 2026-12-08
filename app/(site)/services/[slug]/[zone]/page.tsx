import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceZoneView } from '../../../../../components/ServiceZoneView';
import { JsonLd } from '../../../../../components/JsonLd';
import { getSiteData } from '../../../../../lib/server';
import { ZONES, zoneBySlug } from '../../../../../lib/zones';
import { pageMeta, breadcrumbJsonLd, serviceJsonLd, faqJsonLd, projectSlug } from '../../../../../lib/seo';

type Props = { params: { slug: string; zone: string } };

const find = async (slug: string, zoneSlug: string) => {
  const data = await getSiteData();
  return { data, service: data.services.find((s) => s && projectSlug(s.title) === slug), zone: zoneBySlug(zoneSlug) };
};

export async function generateStaticParams() {
  const { services } = await getSiteData();
  return services.filter(Boolean).flatMap((s) => ZONES.map((z) => ({ slug: projectSlug(s.title), zone: z.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, zone } = await find(params.slug, params.zone);
  if (!service || !zone) return { title: 'Página no encontrada', robots: { index: false } };
  return pageMeta({
    title: `${service.title} en ${zone.name}, ${zone.countryName} | Didusa SRL`,
    description: `${service.title} en ${zone.name}: ${service.description}`.slice(0, 158),
    path: `/services/${params.slug}/${zone.slug}`,
    image: service.image,
  });
}

export default async function Page({ params }: Props) {
  const { data, service, zone } = await find(params.slug, params.zone);
  if (!service || !zone) notFound();
  const path = `/services/${params.slug}/${zone.slug}`;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Servicios', path: '/services' },
        { name: service.title, path: `/services/${params.slug}` },
        { name: zone.name, path },
      ])} />
      <JsonLd data={serviceJsonLd(service, path, zone)} />
      <JsonLd data={faqJsonLd(data.faqItems)} />
      <ServiceZoneView service={service} zone={zone} />
    </>
  );
}
