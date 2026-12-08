import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import { loadSiteData, DEFAULT_SITE_DATA, SiteData } from './siteData';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://qtqfpafhwnfjtecpnjjh.supabase.co';
const key =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0cWZwYWZod25manRlY3BuampoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU1NzU5MzEsImV4cCI6MjA4MTE1MTkzMX0.59PFvxO_bPPmBG3Tp0em5LvdssVa_ARlVLnYPhfaRHc';

/** Las consultas del servidor se guardan 5 minutos: el sitio es rápido y los cambios del panel aparecen en minutos. */
export const REVALIDATE_SECONDS = 300;

/** Contenido del sitio leído en el servidor (una sola lectura por petición). */
export const getSiteData = cache(async (): Promise<SiteData> => {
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
