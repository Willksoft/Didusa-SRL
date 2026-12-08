import type { Metadata } from 'next';
import { CorporatePresentation } from '../../../components/CorporatePresentation';
import { isLang, localePath } from '../../../lib/i18n/config';
import { ROUTE_META } from '../../../lib/i18n/meta';
import { pageMeta } from '../../../lib/seo';

type Props = { params: { lang: string } };

export function generateMetadata({ params }: Props): Metadata {
  const lang = isLang(params.lang) ? params.lang : 'es';
  return pageMeta({ lang, ...ROUTE_META[lang].presentation, path: '/presentation' });
}

export default function Page() {
  return <CorporatePresentation />;
}
