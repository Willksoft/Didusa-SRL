'use client';

import React from 'react';
import { DuctNetwork } from './motion/DuctNetwork';
import { DuctNetwork3D } from './motion/DuctNetwork3D';

/** Contenedor con el carril del ducto reservado a la izquierda */
export const Wrap = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`wrap ${className}`}>{children}</div>
);

/** Toda la página es un ducto: este envoltorio dibuja el carril que se llena al hacer scroll */
export const DuctRun = ({ children, id, className = '' }: { children: React.ReactNode; id?: string; className?: string }) => {
  return (
    <main id={id} tabIndex={-1} className={`duct-run outline-none ${className}`}>
      <div className="duct-rail" aria-hidden="true" />
      <DuctNetwork />
      <DuctNetwork3D />
      {children}
    </main>
  );
};

/** Sección con su brida sobre el ducto */
export const Fit = ({
  children, id, tone = 'light', size = 'lg', className = '', labelledBy,
}: { children: React.ReactNode; id?: string; tone?: 'light' | 'white' | 'dark'; size?: 'md' | 'lg'; className?: string; labelledBy?: string }) => {
  const pad = size === 'md' ? 'py-14 md:py-20' : 'py-20 md:py-32';
  const bg = tone === 'dark' ? 'bg-ducto text-white' : tone === 'white' ? 'bg-white' : 'bg-galv';
  return (
    <section id={id} data-tone={tone === 'dark' ? 'dark' : 'light'} aria-labelledby={labelledBy} className={`fit ${bg} ${pad} ${className}`}>
      {children}
    </section>
  );
};

export const H2 = ({ id, children, invert = false, small = false, className = '' }: { id?: string; children: React.ReactNode; invert?: boolean; small?: boolean; className?: string }) => (
  <h2 id={id} className={`display ${small ? 'text-[clamp(1.8rem,3.1vw,2.9rem)]' : 'text-[clamp(2rem,4.6vw,4rem)]'} ${invert ? 'text-white' : 'text-ducto'} ${className}`}>{children}</h2>
);

export const Lead = ({ children, invert = false, className = '' }: { children: React.ReactNode; invert?: boolean; className?: string }) => (
  <p className={`max-w-[62ch] text-lg leading-relaxed ${invert ? 'text-slate-300' : 'text-acero'} ${className}`}>{children}</p>
);
