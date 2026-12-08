import React from 'react';
import { Reveal } from './Reveal';

export const Container = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
);

export const Eyebrow = ({ children, invert = false }: { children: React.ReactNode; invert?: boolean }) => (
  <span className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] ${invert ? 'text-secondary' : 'text-primary'}`}>
    <span aria-hidden="true" className={`h-px w-8 ${invert ? 'bg-secondary' : 'bg-primary'}`} />
    {children}
  </span>
);

export const SectionHeading = ({
  eyebrow, title, description, align = 'left', invert = false, action,
}: {
  eyebrow: string; title: string; description?: string; align?: 'left' | 'center'; invert?: boolean; action?: React.ReactNode;
}) => (
  <div className={`mb-12 md:mb-16 flex flex-col gap-6 ${align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
    <Reveal className={align === 'center' ? 'max-w-3xl' : 'max-w-2xl'}>
      <Eyebrow invert={invert}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.15] tracking-tight ${invert ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {description && <p className={`mt-4 text-base sm:text-lg leading-relaxed ${invert ? 'text-slate-300' : 'text-slate-600'}`}>{description}</p>}
    </Reveal>
    {action}
  </div>
);

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-blue-800 active:scale-[0.98]';
export const btnLight =
  'inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-lg transition hover:bg-slate-100 active:scale-[0.98]';
export const btnGhost =
  'inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-7 py-3.5 text-sm font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white';
export const btnGhostInvert =
  'inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-ink';
