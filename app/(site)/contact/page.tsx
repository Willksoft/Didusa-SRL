import type { Metadata } from 'next';
import { ContactPage } from '../../../components/Pages';
import { JsonLd } from '../../../components/JsonLd';
import { getSiteData } from '../../../lib/server';
import { pageMeta, breadcrumbJsonLd } from '../../../lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteData();
  return pageMeta({
    title: 'Contacto y Cotizaciones en Punta Cana y Jamaica | Didusa SRL',
    description: 'Pida su cotización a Didusa SRL: WhatsApp +1 (829) 208-8107, oficina en Punta Cana y sucursal en Montego Bay, Jamaica. Atención 24 horas.',
    path: '/contact',
    image: data.pageHeaders.contact.bgImage,
  });
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Contacto', path: '/contact' }])} />
      <ContactPage />
    </>
  );
}
