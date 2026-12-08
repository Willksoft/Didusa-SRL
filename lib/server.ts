import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import { loadSiteData, DEFAULT_SITE_DATA, SiteData } from './siteData';
import { Lang, LANGS, DEFAULT_LANG } from './i18n/config';
import { localizeSiteData } from './i18n/localize';
import type { AltSlugs } from './i18n/context';
import { slugify } from '../utils';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://qtqfpafhwnfjtecpnjjh.supabase.co';
const key =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0cWZwYWZod25manRlY3BuampoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU1NzU5MzEsImV4cCI6MjA4MTE1MTkzMX0.59PFvxO_bPPmBG3Tp0em5LvdssVa_ARlVLnYPhfaRHc';

/** Las consultas del servidor se guardan 5 minutos: el sitio es rápido y los cambios del panel aparecen en minutos. */
export const REVALIDATE_SECONDS = 300;

/** Contenido de la base de datos (en español), leído una sola vez por petición. */
const getBaseData = cache(async (): Promise<SiteData> => {
  try {
    const db = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => fetch(input, { ...init, next: { revalidate: REVALIDATE_SECONDS } }) },
    });
    return await loadSiteData(db);
  } catch {
    return DEFAULT_SITE_DATA;
  }
});

/** Contenido del sitio en el idioma pedido. */
export const getSiteData = cache(async (lang: Lang = DEFAULT_LANG): Promise<SiteData> => localizeSiteData(await getBaseData(), lang));

/** Direcciones de servicios y proyectos en cada idioma, en el mismo orden, para el selector de idioma. */
export const getAltSlugs = cache(async (): Promise<AltSlugs> => {
  const per = await Promise.all(LANGS.map((l) => getSiteData(l)));
  const slugs = (pick: (d: SiteData) => { title: string }[]) =>
    Object.fromEntries(LANGS.map((l, i) => [l, pick(per[i]).filter(Boolean).map((x) => slugify(x.title))])) as Record<Lang, string[]>;
  return { services: slugs((d) => d.services), projects: slugs((d) => d.projects) };
});
