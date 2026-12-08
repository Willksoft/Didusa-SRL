import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { ICON_MAP, WHATSAPP_LINK } from '../constants';
import { useData } from '../context/DataContext';
import { Wrap } from './ui';

const DynamicIcon = ({ icon, className }: { icon: string; className?: string }) => {
  const Icon = ICON_MAP[typeof icon === 'string' && ICON_MAP[icon] ? icon : 'Settings'];
  return <Icon className={className} aria-hidden="true" />;
};

/** Abertura circular de ducto: la foto va dentro, rodeada de anillos de aislamiento */
const DuctPort = ({ src, first }: { src: string; first: boolean }) => (
  <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
    <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="temp" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#00a8e8" />
          <stop offset="1" stopColor="#0069b8" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="300" r="296" fill="none" stroke="#cfd9e1" strokeWidth="3" strokeDasharray="1 11" strokeLinecap="round" />
      <circle
        className="ring-draw"
        cx="300" cy="300" r="270" fill="none" stroke="url(#temp)" strokeWidth="8" strokeLinecap="butt"
        pathLength={1} strokeDasharray={1} strokeDashoffset={0} transform="rotate(-90 300 300)"
      />
      <circle cx="300" cy="300" r="246" fill="none" stroke="#0a3560" strokeWidth="1.5" />
    </svg>
    <div className="absolute inset-[9.5%] overflow-hidden rounded-full bg-ducto">
      <img
        src={src}
        alt=""
        width={900}
        height={900}
        decoding="async"
        {...(first
          ? ({ fetchpriority: 'high' } as Record<string, string>)
          : ({ loading: 'lazy', fetchpriority: 'low' } as Record<string, string>))}
        className="hero-img h-full w-full object-cover"
      />
    </div>
  </div>
);

const INTERVAL = 6500;

const Hero = () => {
  const { heroSlides, heroFeatures } = useData();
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
      aria-roledescription="carrusel"
      aria-label="Presentación de Didusa SRL"
      className="pb-4 pt-28 md:pt-36"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <Wrap>
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-[900ms] ease-[cubic-bezier(.65,0,.2,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${active * 100}%)` }}
            aria-live={auto ? 'off' : 'polite'}
          >
            {heroSlides.map((slide, i) => (
              <div
                key={slide.id ?? i}
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${i + 1} de ${total}`}
                aria-hidden={i === active ? undefined : true}
                {...(i === active ? {} : ({ inert: '' } as Record<string, string>))}
                data-active={i === active ? 'true' : 'false'}
                className="hero-slide grid w-full flex-none items-center gap-12 lg:grid-cols-12 lg:gap-6"
              >
                <div className="lg:col-span-7">
                  {slide.badge && (
                    <p className="hero-in mb-6 flex items-center gap-3 text-sm font-bold text-acero" style={{ ['--d' as any]: '0ms' }}>
                      <span aria-hidden="true" className="h-2 w-9 bg-frio" />
                      {slide.badge}
                    </p>
                  )}
                  {i === 0 ? (
                    <h1 className="hero-in display text-[clamp(2.1rem,4.7vw,4.7rem)] text-ducto" style={{ ['--d' as any]: '80ms' }}>{slide.title}</h1>
                  ) : (
                    <p className="hero-in display text-[clamp(2.1rem,4.7vw,4.7rem)] text-ducto" style={{ ['--d' as any]: '80ms' }}>{slide.title}</p>
                  )}
                  <p className="hero-in mt-7 max-w-[34rem] text-lg leading-relaxed text-acero" style={{ ['--d' as any]: '200ms' }}>{slide.subtitle}</p>
                  <div className="hero-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-5" style={{ ['--d' as any]: '320ms' }}>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-azul">
                      <Phone size={18} aria-hidden="true" />
                      {slide.buttonText || 'Pedir cotización'}
                    </a>
                    <Link to="/services" className="link-line">Ver servicios</Link>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <DuctPort src={slide.bg} first={i === 0} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {total > 1 && (
          <div className="mt-10 flex flex-wrap items-center gap-4" role="group" aria-label="Control de diapositivas">
            <button type="button" onClick={() => go(active - 1)} aria-label="Diapositiva anterior" className="flex h-11 w-11 items-center justify-center border-2 border-ducto text-ducto transition hover:bg-ducto hover:text-white">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(active + 1)} aria-label="Diapositiva siguiente" className="flex h-11 w-11 items-center justify-center border-2 border-ducto text-ducto transition hover:bg-ducto hover:text-white">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            {!reduced && (
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pausar presentación' : 'Reanudar presentación'} className="flex h-11 w-11 items-center justify-center border-2 border-ducto text-ducto transition hover:bg-ducto hover:text-white">
                {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
              </button>
            )}
            <ol className="ml-2 flex gap-2">
              {heroSlides.map((_, i) => (
                <li key={i}>
                  <button type="button" onClick={() => setActive(i)} aria-label={`Ir a la diapositiva ${i + 1}`} aria-current={i === active ? 'true' : undefined}
                    className="relative block h-2 w-10 overflow-hidden bg-chapa">
                    {i === active && (
                      <span
                        key={`${active}-${auto}`}
                        className={`absolute inset-y-0 left-0 bg-azul ${auto ? 'hero-progress' : 'w-full'}`}
                        style={auto ? { animationDuration: `${INTERVAL}ms` } : undefined}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Características: una ficha técnica, no tarjetas */}
        {heroFeatures.length > 0 && (
          <ul className="mt-16 grid border-t-2 border-ducto md:mt-24 md:grid-cols-3">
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
