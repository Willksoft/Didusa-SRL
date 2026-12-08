import { createClient } from '@supabase/supabase-js';

// The anon key is a public, RLS-protected key by design. Prefer env vars so projects can be rotated
// without code changes; the literal values remain as fallback so the current deployment keeps working.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://qtqfpafhwnfjtecpnjjh.supabase.co';
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0cWZwYWZod25manRlY3BuampoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU1NzU5MzEsImV4cCI6MjA4MTE1MTkzMX0.59PFvxO_bPPmBG3Tp0em5LvdssVa_ARlVLnYPhfaRHc';

// En el servidor (prerender) no hay sesión: sin temporizadores que mantengan vivo el proceso de compilación.
const isBrowser = typeof window !== 'undefined';
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: isBrowser, autoRefreshToken: isBrowser, detectSessionInUrl: isBrowser },
});
