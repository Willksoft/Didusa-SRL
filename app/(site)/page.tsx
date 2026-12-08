import type { Metadata } from 'next';
import { LandingPage } from '../../components/LandingPage';
import { getSiteData } from '../../lib/server';
import { JsonLd } from '../../components/JsonLd';
import { pageMeta, faqJsonLd } from '../../lib/seo';

export function generateMetadata(): Metadata {
  return pageMeta({
    title: 'Didusa SRL | Aire Acondicionado, Ductos y HVAC en Punta Cana',
    description: 'Instalación de aire acondicionado, diseño e instalación de ductos, climatización HVAC, aislamiento térmico y sheetrock para hoteles, resorts e industria en Punta Cana y toda República Dominicana. Atención 24 horas.',
    path: '/',
  });
}

export default async function Page() {
  const data = await getSiteData();
  return (
    <>
      <JsonLd data={faqJsonLd(data.faqItems)} />
      <LandingPage />
    </>
  );
}
