import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceZoneView } from '../../../../components/ServiceZoneView';
import { JsonLd } from '../../../../components/JsonLd';
import { getSiteData } from '../../../../lib/server';
import { pageMeta, breadcrumbJsonLd, serviceJsonLd, faqJsonLd, projectSlug } from '../../../../lib/seo';

type Props = { params: { slug: string } };

const find = async (slug: string) => {
  const data = await getSiteData();
  return { data, service: data.services.find((s) => s && projectSlug(s.title) === slug) };
};

export async function generateStaticParams() {
  const { services } = await getSiteData();
  return services.filter(Boolean).map((s) => ({ slug: projectSlug(s.title) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await find(params.slug);
  if (!service) return { title: 'Servicio no encontrado', robots: { index: false } };
  return pageMeta({
    title: `${service.title} en República Dominicana y Jamaica | Didusa SRL`,
    description: service.description.slice(0, 158),
    path: `/services/${params.slug}`,
    image: service.image,
  });
}

export default async function Page({ params }: Props) {
  const { data, service } = await find(params.slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Servicios', path: '/services' }, { name: service.title, path: `/services/${params.slug}` }])} />
      <JsonLd data={serviceJsonLd(service, `/services/${params.slug}`)} />
      <JsonLd data={faqJsonLd(data.faqItems)} />
      <ServiceZoneView service={service} />
    </>
  );
}
