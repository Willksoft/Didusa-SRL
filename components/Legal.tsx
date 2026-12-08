'use client';
import React from 'react';
import { Link } from './nav';
import { useLang } from '../lib/i18n/context';
import { LEGAL, LegalKind } from '../lib/legal';

/** Página de texto legal: una sola columna de lectura. */
export const LegalPage = ({ kind }: { kind: LegalKind }) => {
  const lang = useLang();
  const { docs, updatedLabel, seeAlso, other } = LEGAL[lang];
  const doc = docs[kind];
  const next = other[kind];
  return (
    <article className="bg-white pb-20 pt-32 md:pb-28 md:pt-44">
      <div className="wrap">
        <h1 className="display text-[clamp(2.2rem,5vw,4.2rem)] text-ducto">{doc.title}</h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-acero">{doc.intro}</p>
        <p className="mt-3 text-sm font-semibold text-acero">{updatedLabel}: {doc.updated}</p>

        <div className="mt-12 max-w-[68ch] border-t-2 border-ducto">
          {doc.sections.map((s) => (
            <section key={s.h} className="border-b border-chapa py-8">
              <h2 className="text-2xl font-extrabold text-ducto">{s.h}</h2>
              {s.p?.map((t) => (
                <p key={t} className="mt-4 text-lg leading-relaxed text-acero">{t}</p>
              ))}
              {s.ul && (
                <ul className="mt-4 space-y-2.5">
                  {s.ul.map((t) => (
                    <li key={t} className="flex gap-3 text-lg leading-relaxed text-acero">
                      <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-3 flex-none bg-azul" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.after?.map((t) => (
                <p key={t} className="mt-4 text-lg leading-relaxed text-acero">{t}</p>
              ))}
            </section>
          ))}
        </div>

        <p className="mt-10 text-acero">
          {seeAlso}: <Link to={next.href} className="link-line font-bold text-ducto">{next.label}</Link>
        </p>
      </div>
    </article>
  );
};
