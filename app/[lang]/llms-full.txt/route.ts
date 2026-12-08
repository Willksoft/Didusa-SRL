import { getSiteData } from '../../../lib/server';
import { llmsFullTxt } from '../../../lib/llms';
import { LANGS, isLang } from '../../../lib/i18n/config';

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function GET(_req: Request, { params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) return new Response('Not found', { status: 404 });
  const body = llmsFullTxt(await getSiteData(params.lang), params.lang);
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' } });
}
