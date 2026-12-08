import type { Metadata } from 'next';
import { ServicesPage } from '../../../../components/Pages';
import { JsonLd } from '../../../../components/JsonLd';
import { getSiteData } from '../../../../lib/server';
import { isLang } from '../../../../lib/i18n/config';
import { ROUTE_META, CRUMBS } from '../../../../lib/i18n/meta';
import { pageMeta, breadcrumbJsonLd } from '../../../../lib/seo';

type Props = { params: { lang: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const data = await getSiteData(lang);
  return pageMeta({ lang, ...ROUTE_META[lang].services, path: '/services', image: data.pageHeaders.services.bgImage });
}

export default function Page({ params }: Props) {
  const lang = isLang(params.lang) ? params.lang : 'es';
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: CRUMBS[lang].services, path: '/services' }], lang)} />
      <ServicesPage />
    </>
  );
}
