import type { Metadata } from 'next';
import { ServicesPage } from '../../../components/Pages';
import { JsonLd } from '../../../components/JsonLd';
import { getSiteData } from '../../../lib/server';
import { pageMeta, breadcrumbJsonLd } from '../../../lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteData();
  return pageMeta({
    title: 'Ductos, Aire Acondicionado y Aislamiento en Punta Cana | Didusa SRL',
    description: 'Instalación de aire acondicionado, diseño e instalación de ductos, agua helada, contra incendios, aislamiento térmico de tuberías, sheetrock y ventanas acústicas en República Dominicana.',
    path: '/services',
    image: data.pageHeaders.services.bgImage,
  });
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Servicios', path: '/services' }])} />
      <ServicesPage />
    </>
  );
}
