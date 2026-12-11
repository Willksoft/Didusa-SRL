import { permanentRedirect } from 'next/navigation';
import { isLang, localePath } from '../../../lib/i18n/config';

export default function Page({ params }: { params: { lang: string } }) {
  permanentRedirect(localePath(isLang(params.lang) ? params.lang : 'es', '/presentation'));
}
