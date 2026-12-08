'use client';
import React from 'react';
import { Globe } from 'lucide-react';
import { useLang, useAltSlugs, AltSlugs } from '../lib/i18n/context';
import { useLocation } from './nav';
import { LANG_COOKIE, LANG_NAME, LANG_TAG, Lang, localePath, otherLang } from '../lib/i18n/config';

/** Ruta interna equivalente en el otro idioma: las direcciones de servicios y proyectos cambian con el título traducido. */
function counterpart(path: string, from: Lang, to: Lang, alt: AltSlugs | null): string {
  const m = path.match(/^\/(services|projects)\/([^/]+)(\/[^/]+)?$/);
  if (!m) return path;
  const kind = m[1] as 'services' | 'projects';
  const i = alt ? alt[kind][from].indexOf(m[2]) : -1;
  if (i < 0 || !alt) return `/${kind}`;
  return `/${kind}/${alt[kind][to][i]}${m[3] ?? ''}`;
}

/** Cambia al otro idioma en la misma página y recuerda la elección. Es un enlace normal: funciona sin JavaScript. */
export const LanguageSwitcher = ({ compact = false, className = '' }: { compact?: boolean; className?: string }) => {
  const lang = useLang();
  const alt = useAltSlugs();
  const { pathname } = useLocation();
  const other = otherLang(lang);
  const href = localePath(other, counterpart(pathname, lang, other, alt));
  return (
    <a
      href={href}
      hrefLang={LANG_TAG[other]}
      lang={LANG_TAG[other]}
      onClick={() => { document.cookie = `${LANG_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`; }}
      className={`inline-flex min-h-[2.75rem] items-center gap-2 px-1 text-sm font-bold text-acero transition-colors hover:text-ducto ${className}`}
      aria-label={LANG_NAME[other]}
    >
      <Globe size={16} aria-hidden="true" />
      <span aria-hidden="true">{compact ? other.toUpperCase() : LANG_NAME[other]}</span>
    </a>
  );
};
