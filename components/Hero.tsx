import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { ICON_MAP, WHATSAPP_LINK } from '../constants';
import { useData } from '../context/DataContext';
import { Wrap } from './ui';

const DynamicIcon = ({ icon, className }: { icon: string; className?: string }) => {
  const Icon = ICON_MAP[typeof icon === 'string' && ICON_MAP[icon] ? icon : 'Settings'];
  return <Icon className={className} aria-hidden="true" />;
};

/** Abertura circular de ducto: la foto va dentro, rodeada de anillos de aislamiento */
const DuctPort = ({ slides, active }: { slides: any[]; active: number }) => (
  <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
    <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="temp" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#16a5c8" />
          <stop offset="1" stopColor="#ff5a2c" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="300" r="296" fill="none" stroke="#c9d1d6" strokeWidth="3" strokeDasharray="1 11" strokeLinecap="round" />
      <circle
        className="ring-draw"
        cx="300" cy="300" r="270" fill="none" stroke="url(#temp)" strokeWidth="8" strokeLinecap="butt"
        pathLength={1} strokeDasharray={1} strokeDashoffset={0} transform="rotate(-90 300 300)"
      />
      <circle cx="300" cy="300" r="246" fill="none" stroke="#0c2233" strokeWidth="1.5" />
    </svg>
    <div className="absolute inset-[9.5%] overflow-hidden rounded-full bg-ducto">
      {slides.map((slide, i) => (
        <img
          key={slide.id ?? i}
          src={slide.bg}
          alt=""
          width={900}
          height={900}
          decoding="async"
          {...(i === 0
            ? ({ fetchpriority: 'high' } as Record<string, string>)
            : ({ loading: 'lazy', fetchpriority: 'low' } as Record<string, string>))}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
    </div>
  </div>
);

const Hero = () => {
  const { heroSlides, heroFeatures } = useData();
  const [active, setActive] = useState(0);
  if (heroSlides.length === 0) return null;

  const total = heroSlides.length;
  const go = (i: number) => setActive((i + total) % total);
  const slide = heroSlides[active];

  return (
    <section aria-roledescription="carrusel" aria-label="Presentación de Didusa SRL" className="pb-4 pt-28 md:pt-36">
      <Wrap>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            {slide.badge && (
              <p className="mb-6 flex items-center gap-3 text-sm font-bold text-acero">
                <span aria-hidden="true" className="h-2 w-9 bg-calor" />
                {slide.badge}
              </p>
            )}
            {/* Sin rotación automática: el visitante decide cuándo cambiar de diapositiva */}
            <div aria-live="polite">
              <h1 className="display text-[clamp(2.1rem,4.7vw,4.7rem)] text-ducto">{slide.title}</h1>
              <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-acero">{slide.subtitle}</p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-calor">
                <Phone size={18} aria-hidden="true" />
                {slide.buttonText || 'Pedir cotización'}
              </a>
              <Link to="/services" className="link-line">Ver servicios</Link>
            </div>

            {total > 1 && (
              <div className="mt-12 flex items-center gap-4" role="group" aria-label="Cambiar diapositiva">
                <button type="button" onClick={() => go(active - 1)} aria-label="Diapositiva anterior" className="flex h-11 w-11 items-center justify-center border-2 border-ducto text-ducto transition hover:bg-ducto hover:text-white">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(active + 1)} aria-label="Diapositiva siguiente" className="flex h-11 w-11 items-center justify-center border-2 border-ducto text-ducto transition hover:bg-ducto hover:text-white">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
                <ol className="ml-2 flex gap-2">
                  {heroSlides.map((_, i) => (
                    <li key={i}>
                      <button type="button" onClick={() => setActive(i)} aria-label={`Ir a la diapositiva ${i + 1}`} aria-current={i === active ? 'true' : undefined}
                        className={`block h-2 transition-all ${i === active ? 'w-10 bg-calor' : 'w-5 bg-chapa hover:bg-acero'}`} />
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <DuctPort slides={heroSlides} active={active} />
          </div>
        </div>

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
