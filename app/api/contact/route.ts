import { NextResponse } from 'next/server';

/**
 * Guarda cada solicitud del formulario de contacto en la tabla `contact_messages` de Supabase
 * (ver db_contact_messages.sql). El formulario abre WhatsApp de todos modos: si la tabla aún no
 * existe o la base de datos falla, el visitante no nota nada y la solicitud sigue llegando por WhatsApp.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://qtqfpafhwnfjtecpnjjh.supabase.co';
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0cWZwYWZod25manRlY3BuampoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU1NzU5MzEsImV4cCI6MjA4MTE1MTkzMX0.59PFvxO_bPPmBG3Tp0em5LvdssVa_ARlVLnYPhfaRHc';
const SITE = 'srl';

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  // Campo trampa: las personas no lo ven; si viene relleno es un robot y se descarta en silencio.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const message = clean(body.message, 4000);
  const page = clean(body.page, 200);

  if (name.length < 2 || phone.replace(/\D/g, '').length < 7 || message.length < 10 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ site: SITE, name, phone, email: email || null, message, page: page || null }),
      cache: 'no-store',
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: 'storage' }, { status: 502 });
  } catch {
    return NextResponse.json({ ok: false, error: 'storage' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
