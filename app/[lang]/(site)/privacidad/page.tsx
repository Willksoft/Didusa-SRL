import type { Metadata } from 'next';
import { LegalPage } from '../../../../components/Legal';
import { JsonLd } from '../../../../components/JsonLd';
import { isLang } from '../../../../lib/i18n/config';
import { ROUTE_META, CRUMBS } from '../../../../lib/i18n/meta';
import { pageMeta, breadcrumbJsonLd } from '../../../../lib/seo';

type Props = { params: { lang: string } };

export function generateMetadata({ params }: Props): Metadata {
  const lang = isLang(params.lang) ? params.lang : 'es';
  return pageMeta({ lang, ...ROUTE_META[lang].privacy, path: '/privacidad' });
}

export default function Page({ params }: Props) {
  const lang = isLang(params.lang) ? params.lang : 'es';
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: CRUMBS[lang].privacy, path: '/privacidad' }], lang)} />
      <LegalPage kind="privacy" />
    </>
  );
}
