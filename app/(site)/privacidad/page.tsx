import type { Metadata } from 'next';
import { LegalPage } from '../../../components/Legal';
import { JsonLd } from '../../../components/JsonLd';
import { PRIVACIDAD } from '../../../lib/legal';
import { pageMeta, breadcrumbJsonLd } from '../../../lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Política de privacidad | Didusa SRL',
  description: 'Qué datos personales recoge Didusa SRL en su sitio web, para qué los usa y cómo consultarlos, corregirlos o pedir que se eliminen.',
  path: '/privacidad',
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Política de privacidad', path: '/privacidad' }])} />
      <LegalPage doc={PRIVACIDAD} other={{ label: 'Términos de uso', href: '/terminos' }} />
    </>
  );
}
