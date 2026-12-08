import type { Metadata } from 'next';
import { LegalPage } from '../../../components/Legal';
import { JsonLd } from '../../../components/JsonLd';
import { TERMINOS } from '../../../lib/legal';
import { pageMeta, breadcrumbJsonLd } from '../../../lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Términos de uso | Didusa SRL',
  description: 'Condiciones de uso del sitio web de Didusa SRL: alcance de la información, cotizaciones, propiedad del contenido y ley aplicable.',
  path: '/terminos',
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Términos de uso', path: '/terminos' }])} />
      <LegalPage doc={TERMINOS} other={{ label: 'Política de privacidad', href: '/privacidad' }} />
    </>
  );
}
