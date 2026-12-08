'use client';
import React, { createContext, useContext } from 'react';
import { Lang, DEFAULT_LANG } from './config';

/** Para cada página dinámica: dirección equivalente en el otro idioma (los títulos traducidos dan otras direcciones). */
export interface AltSlugs { services: Record<Lang, string[]>; projects: Record<Lang, string[]> }

const Ctx = createContext<{ lang: Lang; alt: AltSlugs | null }>({ lang: DEFAULT_LANG, alt: null });

export const LangProvider = ({ lang, alt = null, children }: { lang: Lang; alt?: AltSlugs | null; children: React.ReactNode }) => (
  <Ctx.Provider value={{ lang, alt }}>{children}</Ctx.Provider>
);

export const useLang = () => useContext(Ctx).lang;
export const useAltSlugs = () => useContext(Ctx).alt;

/** Textos de la interfaz en el idioma actual: `const t = useT({ es: {...}, en: {...} })`. */
export function useT<T>(dict: Record<Lang, T>): T {
  return dict[useLang()];
}
