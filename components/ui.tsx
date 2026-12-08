'use client';

import React, { useEffect, useRef } from 'react';

/** Contenedor con el carril del ducto reservado a la izquierda */
export const Wrap = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`wrap ${className}`}>{children}</div>
);

/**
 * Cada sección (menos la primera, que ya está a la vista) entra con una animación al llegar a la pantalla.
 * Solo se oculta lo que está por debajo del pliegue, así que sin JavaScript o con "reducir movimiento" todo se ve igual.
 */
function useSectionReveal(host: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const main = host.current;
    if (!main || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          (e.target as HTMLElement).dataset.reveal = 'in';
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    const scan = () => {
      Array.from(main.children).forEach((el, i) => {
        const node = el as HTMLElement;
        if (i === 0 || node.tagName !== 'SECTION' || node.dataset.reveal) return;
        if (node.getBoundingClientRect().top < window.innerHeight * 0.85) return;
        node.dataset.reveal = 'pending';
        io.observe(node);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(main, { childList: true });
    return () => { mo.disconnect(); io.disconnect(); };
  }, [host]);
}

/** Toda la página es un ducto: este envoltorio dibuja el carril que se llena al hacer scroll */
export const DuctRun = ({ children, id, className = '' }: { children: React.ReactNode; id?: string; className?: string }) => {
  const ref = useRef<HTMLElement>(null);
  useSectionReveal(ref);
  return (
    <main ref={ref} id={id} tabIndex={-1} className={`duct-run outline-none ${className}`}>
      <div className="duct-rail" aria-hidden="true" />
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
