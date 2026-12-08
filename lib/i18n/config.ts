/**
 * Idiomas del sitio. El idioma por defecto vive en la raíz (/services) y el otro bajo su prefijo (/en/services),
 * así las direcciones que ya están indexadas no cambian.
 */
export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'es';
export const SECOND_LANG: Lang = 'en';

export const isLang = (v: unknown): v is Lang => typeof v === 'string' && (LANGS as readonly string[]).includes(v);
export const otherLang = (l: Lang): Lang => (l === DEFAULT_LANG ? SECOND_LANG : DEFAULT_LANG);

/** Cookie donde se recuerda el idioma que la persona eligió con el selector. */
export const LANG_COOKIE = 'didusa_lang';

/** Etiqueta BCP 47 para `<html lang>` y hreflang. */
export const LANG_TAG: Record<Lang, string> = { es: 'es-DO', en: 'en-DO' };
/** Formato de og:locale. */
export const OG_LOCALE: Record<Lang, string> = { es: 'es_DO', en: 'en_US' };
export const LANG_NAME: Record<Lang, string> = { es: 'Español', en: 'English' };

/** Dirección pública de algunas páginas en cada idioma (ruta interna → ruta visible). La ruta interna es la carpeta de `app/`. */
const ALIASES: Record<Lang, Record<string, string>> = {
  es: {},
  en: { '/privacidad': '/privacy', '/terminos': '/terms' },
};
const invert = (m: Record<string, string>) => Object.fromEntries(Object.entries(m).map(([k, v]) => [v, k]));

const normalize = (p: string) => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p || '/');

/** Ruta interna (`/privacidad`) → ruta que ve el visitante en ese idioma (`/en/privacy`). Respeta `?query` y `#hash`. */
export function localePath(lang: Lang, path: string): string {
  const m = path.match(/^([^?#]*)(.*)$/)!;
  const pathname = normalize(m[1] || '/');
  const shown = ALIASES[lang][pathname] ?? pathname;
  const full = lang === DEFAULT_LANG ? shown : shown === '/' ? `/${lang}` : `/${lang}${shown}`;
  return full + m[2];
}

/** Ruta visible (con o sin prefijo) → idioma y ruta interna. */
export function parsePath(pathname: string): { lang: Lang; path: string } {
  // Con el rewrite del middleware, las rutas del idioma por defecto llegan internamente como /{DEFAULT}/…: también se quita ese prefijo.
  const m = pathname.match(/^\/([a-z]{2})(?=\/|$)(.*)$/);
  const prefixed = !!m && isLang(m[1]);
  const lang: Lang = prefixed ? (m![1] as Lang) : DEFAULT_LANG;
  const rest = normalize(prefixed ? m![2] || '/' : pathname || '/');
  return { lang, path: invert(ALIASES[lang])[rest] ?? rest };
}

/** Idioma preferido según la cabecera Accept-Language (undefined si no pide ninguno de los dos). */
export function langFromAcceptLanguage(header: string | null | undefined): Lang | undefined {
  if (!header) return undefined;
  const prefs = header
    .split(',')
    .map((part, i) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      return { base: tag.trim().toLowerCase().split('-')[0], q: q ? parseFloat(q.slice(2)) : 1, i };
    })
    .filter((p) => p.base && !Number.isNaN(p.q) && p.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  return prefs.map((p) => p.base).find(isLang);
}
