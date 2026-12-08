import type { Metadata } from 'next';
import { AboutPage } from '../../../components/Pages';
import { JsonLd } from '../../../components/JsonLd';
import { getSiteData } from '../../../lib/server';
import { pageMeta, breadcrumbJsonLd } from '../../../lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteData();
  return pageMeta({
    title: 'Quiénes Somos: Ingeniería de Ductos y Climatización en RD | Didusa SRL',
    description: 'Didusa SRL: más de 10 años en el mercado dominicano diseñando e instalando sistemas de ductos, HVAC y construcción ligera con sedes en Punta Cana y Jamaica.',
    path: '/about',
    image: data.pageHeaders.about.bgImage,
  });
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Nosotros', path: '/about' }])} />
      <AboutPage />
    </>
  );
}
