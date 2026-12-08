'use client';
import { Img } from './Img';

import React, { useEffect, useState } from 'react';
import { Link } from './nav';
import { ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { ICON_MAP, whatsappLink } from '../constants';
import { useLang, useT } from '../lib/i18n/context';
import { useData } from '../context/DataContext';
import { Wrap } from './ui';

const DynamicIcon = ({ icon, className }: { icon: string; className?: string }) => {
  const Icon = ICON_MAP[typeof icon === 'string' && ICON_MAP[icon] ? icon : 'Settings'];
  return <Icon className={className} aria-hidden="true" />;
};

const INTERVAL = 6500;

const COPY = {
  es: {
    carousel: 'carrusel',
    label: 'Presentación de Didusa SRL',
    slide: 'diapositiva',
    slideOf: (n: number, total: number) => `${n} de ${total}`,
    quote: 'Pedir cotización',
    services: 'Ver servicios',
    controls: 'Control de diapositivas',
    prev: 'Diapositiva anterior',
    next: 'Diapositiva siguiente',
    pause: 'Pausar presentación',
    resume: 'Reanudar presentación',
    goTo: (n: number) => `Ir a la diapositiva ${n}`,
  },
  en: {
    carousel: 'carousel',
    label: 'Didusa SRL highlights',
    slide: 'slide',
    slideOf: (n: number, total: number) => `${n} of ${total}`,
    quote: 'Request a quote',
    services: 'View services',
    controls: 'Slide controls',
    prev: 'Previous slide',
    next: 'Next slide',
    pause: 'Pause slideshow',
    resume: 'Resume slideshow',
    goTo: (n: number) => `Go to slide ${n}`,
  },
};

const Hero = () => {
  const { heroSlides, heroFeatures } = useData();
  const lang = useLang();
  const t = useT(COPY);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // el cursor o el foco están sobre el slider
  const [reduced, setReduced] = useState(false);
  const total = heroSlides.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const auto = playing && !held && !reduced && total > 1;
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % total), INTERVAL);
    return () => window.clearTimeout(t);
  }, [auto, active, total]);

  if (total === 0) return null;
  const go = (i: number) => setActive((i + total) % total);

  return (
    <section
      data-carousel
      aria-roledescription={t.carousel}
      aria-label={t.label}
      className="pt-[4.25rem]"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div className="relative min-h-[34rem] overflow-hidden bg-ducto text-white md:min-h-[40rem] lg:h-[min(46rem,calc(100svh-4.25rem))]">
        {/* Fotos a pantalla completa: cada una se funde con la siguiente */}
        {heroSlides.map((slide, i) => (
          <div key={slide.id ?? i} aria-hidden="true" data-active={i === active ? 'true' : 'false'} className="hero-slide absolute inset-0">
            <Img
              src={slide.bg}
              alt=""
              width={1920}
              height={1080}
              decoding="async"
              {...(i === 0
                ? ({ fetchpriority: 'high' } as Record<string, string>)
                : ({ loading: 'lazy', fetchpriority: 'low' } as Record<string, string>))}
              sizes="100vw" quality={60} className="hero-img h-full w-full object-cover"
            />
          </div>
        ))}
        {/* Velo azul para que el texto se lea sobre cualquier foto */}
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,53,96,.92)_0%,rgba(10,53,96,.7)_45%,rgba(10,53,96,.15)_100%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-frio" />

        <Wrap className="relative flex h-full min-h-[inherit] flex-col justify-center py-16 md:py-20">
          <div className="grid" aria-live={auto ? 'off' : 'polite'}>
            {heroSlides.map((slide, i) => (
              <div
                key={slide.id ?? i}
                role="group"
                aria-roledescription={t.slide}
                aria-label={t.slideOf(i + 1, total)}
                aria-hidden={i === active ? undefined : true}
                {...(i === active ? {} : ({ inert: '' } as Record<string, string>))}
                data-active={i === active ? 'true' : 'false'}
                className="hero-slide col-start-1 row-start-1 max-w-[46rem]"
                style={{ pointerEvents: i === active ? 'auto' : 'none', visibility: i === active ? 'visible' : 'hidden', transition: 'visibility 0s linear .8s' }}
              >
                {slide.badge && (
                  <p className="hero-in mb-6 flex items-center gap-3 text-sm font-bold text-white/90" style={{ ['--d' as any]: '0ms' }}>
                    <span aria-hidden="true" className="h-2 w-9 bg-frio" />
                    {slide.badge}
                  </p>
                )}
                {i === 0 ? (
                  <h1 className="hero-in display text-[clamp(2.2rem,5.2vw,5rem)] text-white" style={{ ['--d' as any]: '80ms' }}>{slide.title}</h1>
                ) : (
                  <p className="hero-in display text-[clamp(2.2rem,5.2vw,5rem)] text-white" style={{ ['--d' as any]: '80ms' }}>{slide.title}</p>
                )}
                <p className="hero-in mt-7 max-w-[34rem] text-lg leading-relaxed text-white/90" style={{ ['--d' as any]: '200ms' }}>{slide.subtitle}</p>
                <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={{ ['--d' as any]: '320ms' }}>
                  <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-frio">
                    <Phone size={18} aria-hidden="true" />
                    {slide.buttonText || t.quote}
                  </a>
                  <Link to="/services" className="link-line !text-white">{t.services}</Link>
                </div>
              </div>
            ))}
          </div>

          {total > 1 && (
            <div className="mt-12 flex flex-wrap items-center gap-4" role="group" aria-label={t.controls}>
              <button type="button" onClick={() => go(active - 1)} aria-label={t.prev} className="flex h-11 w-11 items-center justify-center border-2 border-white text-white transition hover:bg-white hover:text-ducto">
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(active + 1)} aria-label={t.next} className="flex h-11 w-11 items-center justify-center border-2 border-white text-white transition hover:bg-white hover:text-ducto">
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              {!reduced && (
                <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t.pause : t.resume} className="flex h-11 w-11 items-center justify-center border-2 border-white text-white transition hover:bg-white hover:text-ducto">
                  {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                </button>
              )}
              <ol className="ml-2 flex gap-2">
                {heroSlides.map((_, i) => (
                  <li key={i}>
                    <button type="button" onClick={() => setActive(i)} aria-label={t.goTo(i + 1)} aria-current={i === active ? 'true' : undefined}
                      className="relative block h-2 w-10 overflow-hidden bg-white/35">
                      {i === active && (
                        <span
                          key={`${active}-${auto}`}
                          className={`absolute inset-y-0 left-0 bg-frio ${auto ? 'hero-progress' : 'w-full'}`}
                          style={auto ? { animationDuration: `${INTERVAL}ms` } : undefined}
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </Wrap>
      </div>

      <Wrap>
        {/* Características: una ficha técnica, no tarjetas */}
        {heroFeatures.length > 0 && (
          <ul className="grid md:grid-cols-3">
            {heroFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-4 border-b border-chapa py-7 md:border-b-0 md:py-8 md:pr-8 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8 md:[&:not(:first-child)]:border-chapa">
                <DynamicIcon icon={feature.icon} className="mt-1 h-7 w-7 flex-none text-frio" />
                <div>
                  <h2 className="text-lg font-extrabold leading-tight text-ducto">{feature.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-acero">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Wrap>
    </section>
  );
};

export default Hero;
