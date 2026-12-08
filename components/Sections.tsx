'use client';
import { Img } from './Img';

import React from 'react';
import { Link } from './nav';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';
import { whatsappLink, WHATSAPP_NUMBER } from '../constants';
import { DEFAULT_LANG, type Lang } from '../lib/i18n/config';
import { useLang, useT } from '../lib/i18n/context';
import { slugify } from '../utils';
import { Fit, H2, Lead, Wrap } from './ui';

/* ------------------------------------------------------------------ Textos */
const es = {
  brandsTitle: 'Empresas que confían en nosotros',
  ctaTitle: 'Servicios técnicos especializados para proyectos de gran escala',
  ctaButton: 'Solicitar cotización',
  steps: [
    { title: 'Evaluación', text: 'Visita técnica y levantamiento de las necesidades del proyecto.' },
    { title: 'Diseño', text: 'Planificación de ductos y sistemas a la medida de cada espacio.' },
    { title: 'Instalación', text: 'Montaje con estándares de calidad y seguridad industrial.' },
    { title: 'Mantenimiento', text: 'Soporte continuo y atención de emergencias las 24 horas.' },
  ],
  processTitle: 'Cómo trabajamos',
  processLead: 'Cuatro fases, del primer contacto al mantenimiento.',
  phase: (n: number) => `Fase ${n}: `,
  projectsTitle: 'Proyectos destacados',
  projectsLead: 'Soluciones de calidad entregadas en toda la República Dominicana.',
  projectsCta: 'Ver todos los proyectos',
  statsTitle: 'Didusa en cifras',
  stats: ['años de experiencia', 'países: República Dominicana y Jamaica', 'atención de emergencias', 'proyectos destacados'],
  testiTitle: 'Lo que dicen de nosotros',
  faqTitle: 'Preguntas frecuentes',
  faqLead: '¿No encuentra su respuesta? Escríbanos y le atendemos directamente.',
  newsTitle: 'Novedades del sector',
  newsCta: 'Ver el blog',
  mapLabel: 'Ubicación',
  mapTitle: 'Mapa de la ubicación de Didusa SRL en Punta Cana',
  mapButton: 'Ver ubicación exacta',
  urgentTitle: '¿Necesita atención inmediata?',
  urgentText: 'Atendemos emergencias las 24 horas. Escríbanos o llame y respondemos a la brevedad.',
  callLabel: 'Llamar',
  jm: {
    title: 'Didusa SRL ahora está en Jamaica',
    lead1: 'Iniciamos operaciones en territorio jamaicano con más de una década de experiencia técnica en ductos, climatización (HVAC), aislamiento térmico, sheetrock y fontanería profesional.',
    lead2: 'Nuestra sede en Bahía de Montego brinda apoyo directo a complejos hoteleros, desarrolladores residenciales y proyectos comerciales e industriales.',
    addressHead: 'Dirección',
    address: ['Half Moon Shopping Village', 'Unidad n.° 9 y 10, Rose Hall', 'Bahía de Montego, St. James'],
    contactHead: 'Contacto directo',
    officeNote: 'Oficina: soporte e ingeniería',
    cta: 'Visitar didusajamaica.com',
    alt: 'Resort en la costa de Jamaica',
    caption: 'Comprometidos con el desarrollo de proyectos hoteleros y comerciales en el Caribe.',
  },
};
const en: typeof es = {
  brandsTitle: 'Companies that trust us',
  ctaTitle: 'Specialized technical services for large-scale projects',
  ctaButton: 'Request a quote',
  steps: [
    { title: 'Evaluation', text: 'Site visit and assessment of the project\'s needs.' },
    { title: 'Design', text: 'Duct and system planning tailored to each space.' },
    { title: 'Installation', text: 'Installation to industrial quality and safety standards.' },
    { title: 'Maintenance', text: 'Ongoing support and 24-hour emergency response.' },
  ],
  processTitle: 'How we work',
  processLead: 'Four phases, from first contact to maintenance.',
  phase: (n: number) => `Phase ${n}: `,
  projectsTitle: 'Featured projects',
  projectsLead: 'Quality solutions delivered across the Dominican Republic.',
  projectsCta: 'View all projects',
  statsTitle: 'Didusa in numbers',
  stats: ['years of experience', 'countries: Dominican Republic and Jamaica', 'emergency response', 'featured projects'],
  testiTitle: 'What our clients say',
  faqTitle: 'Frequently asked questions',
  faqLead: 'Can\'t find your answer? Message us and we\'ll help you directly.',
  newsTitle: 'Industry news',
  newsCta: 'View the blog',
  mapLabel: 'Location',
  mapTitle: 'Map of the Didusa SRL location in Punta Cana',
  mapButton: 'View exact location',
  urgentTitle: 'Need immediate assistance?',
  urgentText: 'We handle emergencies 24 hours a day. Message or call us and we\'ll respond right away.',
  callLabel: 'Call',
  jm: {
    title: 'Didusa SRL is now in Jamaica',
    lead1: 'We have started operations in Jamaica with over a decade of technical experience in ductwork, air conditioning (HVAC), thermal insulation, drywall and professional plumbing.',
    lead2: 'Our Montego Bay office provides direct support to resort complexes, residential developers, and commercial and industrial projects.',
    addressHead: 'Address',
    address: ['Half Moon Shopping Village', 'Unit 9 & 10, Rose Hall', 'Montego Bay, St. James'],
    contactHead: 'Direct contact',
    officeNote: 'Office line: engineering support',
    cta: 'Visit didusajamaica.com',
    alt: 'Resort on the coast of Jamaica',
    caption: 'Committed to developing hotel and commercial projects across the Caribbean.',
  },
};
const COPY = { es, en };

/* ------------------------------------------------------------------ Clientes */
export const BrandsSection = () => {
  const { clientBrands } = useData();
  const t = useT(COPY);
  return (
    <section aria-labelledby="brands-title" className="border-y border-chapa bg-galv py-12 md:py-16">
      <Wrap>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <h2 id="brands-title" className="text-lg font-extrabold text-ducto lg:col-span-3">{t.brandsTitle}</h2>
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
export const CtaBanner = () => {
  const t = useT(COPY);
  const lang = useLang();
  return (
  <Fit tone="white" size="md" labelledBy="cta-title">
    <Wrap>
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <h2 id="cta-title" className="display text-[clamp(1.9rem,4vw,3.4rem)] lg:col-span-8">
          {t.ctaTitle}
        </h2>
        <div className="lg:col-span-4 lg:justify-self-end">
          <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-azul">
            <Phone size={18} aria-hidden="true" /> {t.ctaButton}
          </a>
        </div>
      </div>
    </Wrap>
  </Fit>
  );
};

/* ------------------------------------------------------------------- Proceso */
export const STEPS = COPY[DEFAULT_LANG].steps;
/** Fases del proceso en el idioma indicado / process phases in the given language. */
export const stepsFor = (lang: Lang) => COPY[lang].steps;
export const useSteps = () => useT(COPY).steps;

export const ProcessSection = () => {
  const t = useT(COPY);
  return (
  <Fit labelledBy="process-title">
    <Wrap>
      <H2 id="process-title">{t.processTitle}</H2>
      <Lead className="mt-6">{t.processLead}</Lead>
      <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-0">
        {t.steps.map((step, i) => (
          <li key={step.title} className="relative border-t-2 border-ducto pt-8 md:pr-10">
            <span aria-hidden="true" className="absolute -top-[9px] left-0 h-4 w-8 bg-azul" />
            <p className="display text-6xl text-chapa" aria-hidden="true">{i + 1}</p>
            <h3 className="mt-4 text-2xl font-extrabold">
              <span className="sr-only">{t.phase(i + 1)}</span>{step.title}
            </h3>
            <p className="mt-2 max-w-[28ch] text-acero">{step.text}</p>
          </li>
        ))}
      </ol>
    </Wrap>
  </Fit>
  );
};

/* ----------------------------------------------------------------- Proyectos */
export const ProjectsSection = () => {
  const { projects } = useData();
  const t = useT(COPY);
  const layout = [
    { col: 'md:col-span-7', aspect: 'aspect-[4/3]', gap: '' },
    { col: 'md:col-span-5', aspect: 'aspect-[4/5]', gap: 'md:mt-28' },
  ];
  return (
    <Fit id="projects" tone="white" labelledBy="projects-title">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <H2 id="projects-title">{t.projectsTitle}</H2>
            <Lead className="mt-6">{t.projectsLead}</Lead>
          </div>
          <Link to="/projects" className="btn btn-linea">{t.projectsCta}</Link>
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
                      <p className="text-sm font-bold text-azul">{project.category}</p>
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
  const t = useT(COPY);
  const stats = [
    ['10+', t.stats[0]],
    ['2', t.stats[1]],
    ['24/7', t.stats[2]],
    [`${projects.length || '—'}`, t.stats[3]],
  ];
  return (
    <Fit tone="white" size="md" labelledBy="stats-title">
      <Wrap>
        <h2 id="stats-title" className="sr-only">{t.statsTitle}</h2>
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
  const t = useT(COPY);
  return (
    <Fit labelledBy="testi-title">
      <Wrap>
        <H2 id="testi-title">{t.testiTitle}</H2>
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
  const t = useT(COPY);
  const lang = useLang();
  return (
    <Fit labelledBy="faq-title">
      <Wrap>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <H2 id="faq-title" small>{t.faqTitle}</H2>
              <Lead className="mt-6">{t.faqLead}</Lead>
              <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-ducto mt-8">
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
  const t = useT(COPY);
  return (
    <Fit id="blog" tone="white" labelledBy="news-title">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 id="news-title">{t.newsTitle}</H2>
          <Link to="/blog" className="btn btn-linea">{t.newsCta}</Link>
        </div>
        <ul className="mt-14 border-t-2 border-ducto">
          {blogPosts.slice(0, 4).map(post => (
            <li key={post.id} className="border-b border-chapa">
              <Link to={`/blog/${post.id}`} className="group grid items-center gap-5 py-7 md:grid-cols-[9rem_1fr_11rem] md:gap-10">
                <p className="text-sm font-bold text-acero">
                  <span className="block text-azul">{post.category}</span>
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
export const MapSection = () => {
  const t = useT(COPY);
  return (
  <section data-section="map" aria-label={t.mapLabel} className="bg-galv pb-20 md:pb-28">
    <Wrap>
      <div className="chamfer relative h-[26rem] bg-chapa">
        <iframe
          title={t.mapTitle}
          src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d60497.639117290615!2d-68.3971127!3d18.6144614!3m2!1i1024!2i768!4f13.1!2m1!1sdidusa!5e0!3m2!1ses-419!2sdo!4v1765568162199!5m2!1ses-419!2sdo"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="grayscale transition duration-700 hover:grayscale-0"
        />
        <a href="https://share.google/ywGkH0uL7C7lKnZRn" target="_blank" rel="noopener noreferrer" className="btn btn-ducto absolute bottom-5 left-5 !py-3">
          <MapPin size={18} aria-hidden="true" /> {t.mapButton}
        </a>
      </div>
    </Wrap>
  </section>
  );
};

/* ------------------------------------------------------------- Cierre / contacto */
export const BottomBanner = () => {
  const t = useT(COPY);
  const lang = useLang();
  return (
  <section aria-labelledby="urgent-title" className="fit bg-frio py-20 text-[#04192e] md:py-28">
    <Wrap>
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="urgent-title" className="display text-[clamp(2rem,4.4vw,4rem)]">{t.urgentTitle}</h2>
          <p className="mt-5 max-w-[46ch] text-lg font-medium">{t.urgentText}</p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-ducto w-full justify-between !py-5 text-lg lg:w-auto lg:min-w-[22rem]">
            <span className="flex items-center gap-3"><Phone size={20} aria-hidden="true" /> WhatsApp</span>
            <span>{WHATSAPP_NUMBER}</span>
          </a>
          <a href="tel:+18096628574" className="btn btn-linea w-full justify-between !py-5 text-lg lg:w-auto lg:min-w-[22rem]">
            <span className="flex items-center gap-3"><Phone size={20} aria-hidden="true" /> {t.callLabel}</span>
            <span>+1 (809) 662-8574</span>
          </a>
        </div>
      </div>
    </Wrap>
  </section>
  );
};

/* ------------------------------------------------------------------ Jamaica */
export const JamaicaSection = () => {
  const t = useT(COPY);
  return (
  <Fit tone="dark" labelledBy="jm-title">
    <Wrap>
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <H2 id="jm-title" invert>{t.jm.title}</H2>
          <Lead invert className="mt-8">
            {t.jm.lead1}
          </Lead>
          <Lead invert className="mt-4">
            {t.jm.lead2}
          </Lead>

          <div className="mt-10 grid gap-8 border-t border-slate-500 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-extrabold text-white">{t.jm.addressHead}</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed text-slate-300">
                {t.jm.address.map((line, i) => (
                  <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>
                ))}
              </address>
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">{t.jm.contactHead}</h3>
              <a href="tel:+18768263246" className="display mt-2 block text-3xl text-white transition hover:text-frio" style={{ fontStretch: '112%' }}>+1 (876) 826-3246</a>
              <p className="mt-1 text-sm text-slate-400">{t.jm.officeNote}</p>
            </div>
          </div>
          <a href="https://didusajamaica.com" target="_blank" rel="noopener noreferrer" className="btn btn-frio mt-10">
            {t.jm.cta} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="lg:col-span-6">
          <div className="chamfer relative bg-slate-700">
            <Img
              src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1000&auto=format&fit=crop"
              alt={t.jm.alt}
              width={1000} height={1100} loading="lazy"
              className="aspect-[10/11] w-full object-cover"
            />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ducto/90 to-transparent p-7 pt-20 text-xl font-bold leading-snug text-white md:text-2xl">
              {t.jm.caption}
            </p>
          </div>
        </div>
      </div>
    </Wrap>
  </Fit>
  );
};
