'use client';
import Link from 'next/link';
import { useLang } from '../../lib/i18n/context';
import { localePath, Lang } from '../../lib/i18n/config';

const COPY: Record<Lang, { title: string; text: string; home: string }> = {
  es: { title: 'No encontramos esta página', text: 'Puede que el enlace haya cambiado. Vuelva al inicio o escríbanos por WhatsApp y le ayudamos.', home: 'Volver al inicio' },
  en: { title: "We couldn't find this page", text: 'The link may have changed. Go back to the home page or message us on WhatsApp and we will help.', home: 'Back to home' },
};

export default function NotFound() {
  const lang = useLang();
  const c = COPY[lang];
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-galv px-6 text-center text-ducto">
      <p className="display text-[clamp(4rem,12vw,9rem)] text-azul">404</p>
      <h1 className="display mt-2 text-3xl">{c.title}</h1>
      <p className="mt-4 max-w-[44ch] text-acero">{c.text}</p>
      <Link href={localePath(lang, '/')} className="btn btn-azul mt-8">{c.home}</Link>
    </main>
  );
}
