'use client';
import { Img } from './Img';

import React from 'react';
import { Link } from './nav';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';
import { slugify } from '../utils';
import { Fit, H2, Lead, Wrap } from './ui';

/* ------------------------------------------------------------------ Clientes */
export const BrandsSection = () => {
  const { clientBrands } = useData();
  return (
    <section aria-labelledby="brands-title" className="border-y border-chapa bg-galv py-12 md:py-16">
      <Wrap>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <h2 id="brands-title" className="text-lg font-extrabold text-ducto lg:col-span-3">Empresas que confían en nosotros</h2>
          <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6">
            {clientBrands.map((brand, idx) => (
              <li key={brand.id ?? idx} className="flex items-center">
                {brand.logo ? (
                  <Img src={brand.logo} alt={brand.name} width={170} height={56} sizes="170px" loading="lazy"
                    className="h-11 w-auto max-w-[8.5rem] object-contain mix-blend-multiply grayscale transition duration-300 hover:grayscale-0 md:h-12" />
                ) : (
                  <span className="text-lg font-extrabold text-acero">{brand.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
};

/* ------------------------------------------------------------- Banda mitad */
export const CtaBanner = () => (
  <Fit tone="white" size="md" labelledBy="cta-title">
    <Wrap>
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <h2 id="cta-title" className="display text-[clamp(1.9rem,4vw,3.4rem)] lg:col-span-8">
          Servicios técnicos especializados para proyectos de gran escala
        </h2>
        <div className="lg:col-span-4 lg:justify-self-end">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-azul">
            <Phone size={18} aria-hidden="true" /> Solicitar cotización
          </a>
        </div>
      </div>
    </Wrap>
  </Fit>
);

/* ------------------------------------------------------------------- Proceso */
export const STEPS = [
  { title: 'Evaluación', text: 'Visita técnica y levantamiento de las necesidades del proyecto.' },
  { title: 'Diseño', text: 'Planificación de ductos y sistemas a la medida de cada espacio.' },
  { title: 'Instalación', text: 'Montaje con estándares de calidad y seguridad industrial.' },
  { title: 'Mantenimiento', text: 'Soporte continuo y atención de emergencias las 24 horas.' },
];

export const ProcessSection = () => (
  <Fit labelledBy="process-title">
    <Wrap>
      <H2 id="process-title">Cómo trabajamos</H2>
      <Lead className="mt-6">Cuatro fases, del primer contacto al mantenimiento.</Lead>
      <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-0">
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative border-t-2 border-ducto pt-8 md:pr-10">
            <span aria-hidden="true" className="absolute -top-[9px] left-0 h-4 w-8 bg-azul" />
            <p className="display text-6xl text-chapa" aria-hidden="true">{i + 1}</p>
            <h3 className="mt-4 text-2xl font-extrabold">
              <span className="sr-only">Fase {i + 1}: </span>{step.title}
            </h3>
            <p className="mt-2 max-w-[28ch] text-acero">{step.text}</p>
          </li>
        ))}
      </ol>
    </Wrap>
  </Fit>
);

/* ----------------------------------------------------------------- Proyectos */
export const ProjectsSection = () => {
  const { projects } = useData();
  const layout = [
    { col: 'md:col-span-7', aspect: 'aspect-[4/3]', gap: '' },
    { col: 'md:col-span-5', aspect: 'aspect-[4/5]', gap: 'md:mt-28' },
  ];
  return (
    <Fit id="projects" tone="white" labelledBy="projects-title">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <H2 id="projects-title">Proyectos destacados</H2>
            <Lead className="mt-6">Soluciones de calidad entregadas en toda la República Dominicana.</Lead>
          </div>
          <Link to="/projects" className="btn btn-linea">Ver todos los proyectos</Link>
        </div>

        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {projects.slice(0, 5).map((project, i) => {
            const l = layout[i] ?? { col: 'md:col-span-4', aspect: 'aspect-[4/3]', gap: '' };
            return (
              <li key={project.id} className={`${l.col} ${l.gap}`}>
                <Link to={`/projects/${slugify(project.title)}`} className="group block">
                  <div className="chamfer overflow-hidden bg-chapa">
                    <Img src={project.image} alt="" width={900} height={700} loading="lazy"
                      className={`reveal-clip ${l.aspect} w-full object-cover transition duration-700 group-hover:scale-[1.04]`} />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-frio">{project.category}</p>
                      <h3 className="display mt-1 text-2xl md:text-[1.7rem]" style={{ fontStretch: '112%' }}>
                        <span className="u-grow">{project.title}</span>
                      </h3>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="mt-1 h-6 w-6 flex-none text-ducto transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-frio" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Wrap>
    </Fit>
  );
};

/* ------------------------------------------------------------------ Cifras */
export const StatsSection = () => {
  const { projects } = useData();
  const stats = [
    ['10+', 'años de experiencia'],
    ['2', 'países: República Dominicana y Jamaica'],
    ['24/7', 'atención de emergencias'],
    [`${projects.length || '—'}`, 'proyectos destacados'],
  ];
  return (
    <Fit tone="white" size="md" labelledBy="stats-title">
      <Wrap>
        <h2 id="stats-title" className="sr-only">Didusa en cifras</h2>
        <dl className="grid border-t-2 border-ducto sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="border-b border-chapa py-8 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <dt className="display text-6xl text-ducto" style={{ fontStretch: '125%' }}>{value}</dt>
              <dd className="mt-2 max-w-[18ch] text-acero">{label}</dd>
            </div>
          ))}
        </dl>
      </Wrap>
    </Fit>
  );
};

/* ------------------------------------------------------------ Testimonios */
export const TestimonialsSection = () => {
  const { testimonials } = useData();
  return (
    <Fit labelledBy="testi-title">
      <Wrap>
        <H2 id="testi-title">Lo que dicen de nosotros</H2>
        <ul className="mt-14 grid gap-12 md:grid-cols-3">
          {testimonials.map(t => (
            <li key={t.id}>
              <figure className="border-t-2 border-ducto pt-6">
                <blockquote className="text-xl font-semibold leading-snug">“{t.content}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Img src={t.image} alt="" width={48} height={48} sizes="48px" loading="lazy" className="h-12 w-12 rounded-full object-cover" />
                  <span>
                    <span className="block font-extrabold">{t.name}</span>
                    <span className="block text-sm text-acero">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Wrap>
    </Fit>
  );
};

/* ---------------------------------------------------------------------- FAQ */
export const FAQSection = () => {
  const { faqItems } = useData();
  return (
    <Fit labelledBy="faq-title">
      <Wrap>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <H2 id="faq-title" small>Preguntas frecuentes</H2>
              <Lead className="mt-6">¿No encuentra su respuesta? Escríbanos y le atendemos directamente.</Lead>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ducto mt-8">
                <Phone size={16} aria-hidden="true" /> {WHATSAPP_NUMBER}
              </a>
            </div>
          </div>
          {/* details nativo: teclado, lector de pantalla y búsqueda en página sin código extra; el name los vuelve exclusivos */}
          <div className="border-t-2 border-ducto lg:col-span-8">
            {faqItems.map((item, index) => (
              <details key={index} name="faq" open={index === 0} className="group border-b border-chapa">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="display text-xl md:text-2xl" style={{ fontStretch: '112%' }}>{item.question}</span>
                  <span aria-hidden="true" className="relative h-5 w-5 flex-none">
                    <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-ducto" />
                    <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-azul transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-7 text-lg leading-relaxed text-acero">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Wrap>
    </Fit>
  );
};

/* ------------------------------------------------------------------ Noticias */
export const NewsSection = () => {
  const { blogPosts } = useData();
  return (
    <Fit id="blog" tone="white" labelledBy="news-title">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="news-title">Novedades del sector</H2>
          <Link to="/blog" className="btn btn-linea">Ver el blog</Link>
        </div>
        <ul className="mt-14 border-t-2 border-ducto">
          {blogPosts.slice(0, 4).map(post => (
            <li key={post.id} className="border-b border-chapa">
              <Link to={`/blog/${post.id}`} className="group grid items-center gap-5 py-7 md:grid-cols-[9rem_1fr_11rem] md:gap-10">
                <p className="text-sm font-bold text-acero">
                  <span className="block text-frio">{post.category}</span>
                  {post.date && <span className="block">{post.date}</span>}
                </p>
                <div>
                  <h3 className="display text-2xl md:text-[1.9rem]" style={{ fontStretch: '112%' }}><span className="u-grow">{post.title}</span></h3>
                  <p className="mt-2 line-clamp-2 max-w-[62ch] text-acero">{post.excerpt}</p>
                </div>
                <div className="chamfer chamfer-sm hidden bg-chapa md:block">
                  <Img src={post.image} alt="" width={440} height={300} sizes="(min-width: 768px) 176px, 100vw" loading="lazy" className="aspect-[3/2] w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </Fit>
  );
};

/* ---------------------------------------------------------------------- Mapa */
export const MapSection = () => (
  <section aria-label="Ubicación" className="bg-galv pb-20 md:pb-28">
    <Wrap>
      <div className="chamfer relative h-[26rem] bg-chapa">
        <iframe
          title="Mapa de la ubicación de Didusa SRL en Punta Cana"
          src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d60497.639117290615!2d-68.3971127!3d18.6144614!3m2!1i1024!2i768!4f13.1!2m1!1sdidusa!5e0!3m2!1ses-419!2sdo!4v1765568162199!5m2!1ses-419!2sdo"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="grayscale transition duration-700 hover:grayscale-0"
        />
        <a href="https://share.google/ywGkH0uL7C7lKnZRn" target="_blank" rel="noopener noreferrer" className="btn btn-ducto absolute bottom-5 left-5 !py-3">
          <MapPin size={18} aria-hidden="true" /> Ver ubicación exacta
        </a>
      </div>
    </Wrap>
  </section>
);

/* ------------------------------------------------------------- Cierre / contacto */
export const BottomBanner = () => (
  <section aria-labelledby="urgent-title" className="fit bg-frio py-20 text-[#04192e] md:py-28">
    <Wrap>
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="urgent-title" className="display text-[clamp(2rem,4.4vw,4rem)]">¿Necesita atención inmediata?</h2>
          <p className="mt-5 max-w-[46ch] text-lg font-medium">Atendemos emergencias las 24 horas. Escríbanos o llame y respondemos a la brevedad.</p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ducto w-full justify-between !py-5 text-lg lg:w-auto lg:min-w-[22rem]">
            <span className="flex items-center gap-3"><Phone size={20} aria-hidden="true" /> WhatsApp</span>
            <span>{WHATSAPP_NUMBER}</span>
          </a>
          <a href="tel:+18096628574" className="btn btn-linea w-full justify-between !py-5 text-lg lg:w-auto lg:min-w-[22rem]">
            <span className="flex items-center gap-3"><Phone size={20} aria-hidden="true" /> Llamar</span>
            <span>+1 (809) 662-8574</span>
          </a>
        </div>
      </div>
    </Wrap>
  </section>
);

/* ------------------------------------------------------------------ Jamaica */
export const JamaicaSection = () => (
  <Fit tone="dark" labelledBy="jm-title">
    <Wrap>
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <H2 id="jm-title" invert>Didusa SRL ahora está en Jamaica</H2>
          <Lead invert className="mt-8">
            Iniciamos operaciones en territorio jamaicano con más de una década de experiencia técnica en ductos, climatización (HVAC), aislamiento térmico, sheetrock y fontanería profesional.
          </Lead>
          <Lead invert className="mt-4">
            Nuestra sede en Bahía de Montego brinda apoyo directo a complejos hoteleros, desarrolladores residenciales y proyectos comerciales e industriales.
          </Lead>

          <div className="mt-10 grid gap-8 border-t border-slate-500 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-extrabold text-white">Dirección</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed text-slate-300">
                Half Moon Shopping Village<br />Unidad n.° 9 y 10, Rose Hall<br />Bahía de Montego, St. James
              </address>
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Contacto directo</h3>
              <a href="tel:+18768263246" className="display mt-2 block text-3xl text-white transition hover:text-frio" style={{ fontStretch: '112%' }}>+1 (876) 826-3246</a>
              <p className="mt-1 text-sm text-slate-400">Oficina: soporte e ingeniería</p>
            </div>
          </div>
          <a href="https://didusajamaica.com" target="_blank" rel="noopener noreferrer" className="btn btn-frio mt-10">
            Visitar didusajamaica.com <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="lg:col-span-6">
          <div className="chamfer relative bg-slate-700">
            <Img
              src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1000&auto=format&fit=crop"
              alt="Resort en la costa de Jamaica"
              width={1000} height={1100} loading="lazy"
              className="aspect-[10/11] w-full object-cover"
            />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ducto/90 to-transparent p-7 pt-20 text-xl font-bold leading-snug text-white md:text-2xl">
              Comprometidos con el desarrollo de proyectos hoteleros y comerciales en el Caribe.
            </p>
          </div>
        </div>
      </div>
    </Wrap>
  </Fit>
);
