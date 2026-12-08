import type { Metadata } from 'next';
import { LandingPage } from '../../../components/LandingPage';
import { getSiteData } from '../../../lib/server';
import { JsonLd } from '../../../components/JsonLd';
import { isLang } from '../../../lib/i18n/config';
import { ROUTE_META } from '../../../lib/i18n/meta';
import { pageMeta, faqJsonLd } from '../../../lib/seo';

type Props = { params: { lang: string } };

export function generateMetadata({ params }: Props): Metadata {
  const lang = isLang(params.lang) ? params.lang : 'es';
  return pageMeta({ lang, ...ROUTE_META[lang].home, path: '/' });
}

export default async function Page({ params }: Props) {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const data = await getSiteData(lang);
  return (
    <>
      <JsonLd data={faqJsonLd(data.faqItems)} />
      <LandingPage />
    </>
  );
}
