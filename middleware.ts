import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_LANG, LANG_COOKIE, isLang, langFromAcceptLanguage, localePath, parsePath } from './lib/i18n/config';

/**
 * Idiomas por dirección:
 *  - /servicios → idioma por defecto (se sirve internamente desde /es/...)
 *  - /en/...    → el otro idioma
 * Solo la portada (/) negocia el idioma: primero la cookie del selector y luego Accept-Language del navegador.
 * Los enlaces a páginas concretas se respetan tal cual; los buscadores, que no envían Accept-Language, ven el idioma por defecto.
 */
export const config = {
  matcher: ['/((?!api|admin|_next|fonts|.*\\..*).*)', '/llms.txt', '/llms-full.txt'],
};

const vary = (res: NextResponse) => {
  res.headers.set('Vary', 'Accept-Language, Cookie');
  return res;
};

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const { lang, path } = parsePath(url.pathname);
  const explicitPrefix = url.pathname.match(/^\/([a-z]{2})(?=\/|$)/)?.[1];

  // /es/... (prefijo del idioma por defecto) → dirección sin prefijo
  if (explicitPrefix === DEFAULT_LANG) {
    url.pathname = url.pathname.slice(DEFAULT_LANG.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }

  // Dirección visible que no es la canónica (p. ej. /en/privacidad en vez de /en/privacy)
  const canonical = localePath(lang, path);
  if (canonical !== url.pathname && !/\.[a-z]+$/.test(path)) {
    url.pathname = canonical;
    return NextResponse.redirect(url, 308);
  }

  // Portada sin prefijo: elegir idioma
  if (!explicitPrefix && url.pathname === '/') {
    const cookie = req.cookies.get(LANG_COOKIE)?.value;
    const wanted = isLang(cookie) ? cookie : langFromAcceptLanguage(req.headers.get('accept-language')) ?? DEFAULT_LANG;
    if (wanted !== DEFAULT_LANG) {
      url.pathname = localePath(wanted, '/');
      return vary(NextResponse.redirect(url, 307));
    }
  }

  // Reescritura interna hacia /{lang}/{ruta interna}
  url.pathname = `/${lang}${path === '/' ? '' : path}`;
  return vary(NextResponse.rewrite(url));
}
