import { getSiteData } from '../../lib/server';
import { llmsFullTxt } from '../../lib/llms';

export const revalidate = 3600;

export async function GET() {
  const body = llmsFullTxt(await getSiteData());
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' } });
}
