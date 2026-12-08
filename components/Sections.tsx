import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone, MapPin, Globe, ClipboardList, PenTool, Wrench, ShieldCheck, Star } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Reveal } from './Reveal';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';
import { slugify } from '../utils';
import { Container, Eyebrow, SectionHeading, btnPrimary, btnLight, btnGhost, btnGhostInvert } from './ui';

/* ---------------------------------------------------------------- Brands */
export const BrandsSection = () => {
  const { clientBrands } = useData();
  return (
    <section aria-labelledby="brands-title" className="border-b border-slate-100 bg-white pb-14 pt-16 md:pt-40">
      <Container>
        <h2 id="brands-title" className="text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          Empresas que confían en nosotros
        </h2>
        <ul className="mt-10 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {clientBrands.map((brand, idx) => (
            <li key={brand.id ?? idx} className="flex items-center justify-center">
              {brand.logo ? (
                <img
                  src={brand.logo}
                  alt={brand.name}
                  height={64}
                  loading="lazy"
                  className="h-12 w-auto max-w-[9rem] object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-14"
                />
              ) : (
                <span className="text-xl font-bold text-slate-400">{brand.name}</span>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

/* ------------------------------------------------------------------- CTA */
export const CtaBanner = () => (
  <section className="bg-white py-10 md:py-16">
    <Container>
      <div className="relative overflow-hidden rounded-3xl bg-ink">
        <img
          src="https://images.unsplash.com/photo-1513262627961-c67b2049e32a?q=80&w=2070&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={2070}
          height={1380}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
        <div className="relative grid items-center gap-10 px-6 py-14 sm:px-12 md:py-20 lg:grid-cols-5 lg:px-16">
          <Reveal direction="left" className="lg:col-span-3">
            <Eyebrow invert>Expertos HVAC</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Servicios técnicos para proyectos de gran escala
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Cuéntenos su proyecto y le preparamos una propuesta con diseño, instalación y mantenimiento.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={btnLight}>
                <Phone size={16} aria-hidden="true" /> Solicitar cotización
              </a>
              <Link to="/projects" className={btnGhostInvert}>Ver proyectos</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </Container>
  </section>
);

/* --------------------------------------------------------------- Process */
const STEPS = [
  { title: 'Evaluación', text: 'Visita técnica y levantamiento de necesidades del proyecto.', icon: ClipboardList },
  { title: 'Diseño', text: 'Planificación de ductos y sistemas a la medida de cada espacio.', icon: PenTool },
  { title: 'Instalación', text: 'Montaje con estándares de calidad y seguridad industrial.', icon: Wrench },
  { title: 'Mantenimiento', text: 'Soporte continuo y atención de emergencias las 24 horas.', icon: ShieldCheck },
];

export const ProcessSection = () => (
  <section className="bg-surface py-20 md:py-28">
    <Container>
      <SectionHeading eyebrow="Metodología" title="Cómo trabajamos" description="Un proceso claro en cuatro fases, del primer contacto al mantenimiento." align="center" />
      <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10 lg:block" />
        {STEPS.map((step, idx) => (
          <li key={step.title}>
            <Reveal delay={idx * 100} className="relative h-full">
              <div className="flex h-full flex-col items-start rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 lg:items-center lg:text-center">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 ring-8 ring-surface lg:-mt-12 lg:bg-primary">
                  <step.icon size={24} aria-hidden="true" />
                </div>
                <span className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Fase {idx + 1}</span>
                <h3 className="mt-1 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);

/* -------------------------------------------------------------- Projects */
export const ProjectsSection = () => {
  const { projects } = useData();
  return (
    <section id="projects" className="bg-ink py-20 text-white md:py-28">
      <Container>
        <SectionHeading
          invert
          eyebrow="Portafolio"
          title="Proyectos destacados"
          description="Una muestra de nuestra experiencia entregando soluciones de calidad en República Dominicana."
          action={<Link to="/projects" className={btnGhostInvert}>Ver todos <ArrowRight size={16} aria-hidden="true" /></Link>}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project, idx) => (
            <li key={project.id}>
              <Reveal delay={idx * 80}>
                <Link
                  to={`/projects/${slugify(project.title)}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-slate-800"
                >
                  <img
                    src={project.image}
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  {/* Caption is always visible: hover-only captions are invisible on touch screens */}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{project.category}</span>
                      <h3 className="mt-1 text-lg font-bold leading-snug text-white">{project.title}</h3>
                    </div>
                    <span aria-hidden="true" className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:bg-white group-hover:text-ink">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

/* ----------------------------------------------------------------- Stats */
export const StatsSection = () => {
  const { projects } = useData();
  const stats = [
    { value: '10+', label: 'Años de experiencia' },
    { value: '2', label: 'Países: Rep. Dominicana y Jamaica' },
    { value: '24/7', label: 'Atención de emergencias' },
    { value: `${projects.length || '—'}`, label: 'Proyectos destacados' },
  ];
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left">
            <Eyebrow>Nuestra trayectoria</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              Compromiso con la calidad y la seguridad
            </h2>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Cada proyecto es una oportunidad para demostrar excelencia. Trabajamos con altos estándares para garantizar la durabilidad y eficiencia de nuestras instalaciones en hoteles, industrias y residencias.
            </p>
            <Link to="/contact" className={`${btnPrimary} mt-8`}>Hablar con un especialista <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <dl className="grid grid-cols-2 gap-4">
            {stats.map((s, idx) => (
              <Reveal key={s.label} delay={idx * 100}>
                <div className="h-full rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8">
                  <dd className="order-1 text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">{s.value}</dd>
                  <dt className="mt-2 text-sm font-medium leading-snug text-slate-600">{s.label}</dt>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
};

/* ---------------------------------------------------------- Testimonials */
export const TestimonialsSection = () => {
  const { testimonials } = useData();
  return (
    <section className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="Clientes" title="Lo que dicen de nosotros" align="center" />
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <li key={t.id}>
              <Reveal delay={idx * 120} className="h-full">
                <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8">
                  <div className="flex gap-0.5 text-amber-400" role="img" aria-label={`${t.rating} de 5 estrellas`}>
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" aria-hidden="true" />)}
                  </div>
                  <blockquote className="mt-5 flex-1 text-base leading-relaxed text-slate-700">“{t.content}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-6">
                    <img src={t.image} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-ink">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

/* ------------------------------------------------------------------- FAQ */
export const FAQSection = () => {
  const { faqItems } = useData();
  return (
    <section className="bg-surface py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Preguntas frecuentes</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl">¿Tienes dudas?</h2>
            <p className="mt-4 text-slate-600">Si no encuentras tu respuesta, escríbenos y te atendemos directamente.</p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-6`}>
              <Phone size={16} aria-hidden="true" /> {WHATSAPP_NUMBER}
            </a>
          </Reveal>
          {/* Native disclosure widgets: keyboard, screen-reader and find-in-page support for free;
              the shared name makes them an exclusive accordion */}
          <div className="space-y-3 lg:col-span-8">
            {faqItems.map((item, index) => (
              <details
                key={index}
                name="faq"
                open={index === 0}
                className="group rounded-2xl border border-slate-200 bg-white transition open:border-primary/30 open:shadow-lg open:shadow-ink/5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left text-base font-bold text-ink marker:content-none [&::-webkit-details-marker]:hidden sm:text-lg">
                  {item.question}
                  <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-slate-100 text-lg leading-none text-primary transition group-open:rotate-45 group-open:bg-primary group-open:text-white">+</span>
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

/* ------------------------------------------------------------------ News */
export const NewsSection = () => {
  const { blogPosts } = useData();
  return (
    <section id="blog" className="bg-white py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Blog y noticias"
          title="Novedades del sector"
          action={<Link to="/blog" className={btnGhost}>Ver el blog <ArrowRight size={16} aria-hidden="true" /></Link>}
        />
        <ul className="grid gap-8 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post, idx) => (
            <li key={post.id}>
              <Reveal delay={idx * 100} className="h-full">
                <article className="group relative flex h-full flex-col">
                  <div className="relative overflow-hidden rounded-2xl bg-slate-200">
                    <img src={post.image} alt="" width={800} height={500} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary shadow">{post.category}</span>
                  </div>
                  <h3 className="mt-5 line-clamp-2 text-xl font-bold leading-snug text-ink transition group-hover:text-primary">
                    <Link to={`/blog/${post.id}`} className="after:absolute after:inset-0">{post.title}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-bold text-primary">Leer artículo <ArrowRight size={16} /></span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

/* ------------------------------------------------------------------- Map */
export const MapSection = () => (
  <section aria-label="Ubicación" className="relative h-96 w-full">
    <iframe
      title="Mapa de la ubicación de Didusa SRL en Punta Cana"
      src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d60497.639117290615!2d-68.3971127!3d18.6144614!3m2!1i1024!2i768!4f13.1!2m1!1sdidusa!5e0!3m2!1ses-419!2sdo!4v1765568162199!5m2!1ses-419!2sdo"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="grayscale transition duration-700 hover:grayscale-0"
    />
    <a
      href="https://share.google/ywGkH0uL7C7lKnZRn"
      target="_blank"
      rel="noopener noreferrer"
      className="absolute bottom-6 left-5 z-10 flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink shadow-xl transition hover:bg-slate-100 sm:left-8"
    >
      <MapPin size={18} className="text-primary" aria-hidden="true" /> Ver ubicación exacta
    </a>
  </section>
);

/* ---------------------------------------------------------- Bottom banner */
export const BottomBanner = () => (
  <section className="bg-ink py-16 text-white md:py-20">
    <Container>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <Eyebrow invert>24 horas y emergencias</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">¿Necesita atención inmediata?</h2>
          <p className="mt-4 max-w-md text-slate-300">Calidad, seguridad e innovación en cada proyecto. Escríbanos y respondemos a la brevedad.</p>
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-4 sm:flex-row lg:justify-end">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} !bg-whatsapp !shadow-green-500/20 hover:!bg-whatsappDark`}>
            <Phone size={16} aria-hidden="true" /> {WHATSAPP_NUMBER}
          </a>
          <a href="tel:+18096628574" className={btnGhostInvert}>+1 (809) 662-8574</a>
        </Reveal>
      </div>
    </Container>
  </section>
);

/* --------------------------------------------------------------- Jamaica */
export const JamaicaSection = () => (
  <section className="bg-surface py-20 md:py-28">
    <Container>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal direction="left" className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            <Globe size={14} aria-hidden="true" /> Nueva expansión internacional
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Didusa SRL ahora está en Jamaica
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Iniciamos operaciones en Jamaica con más de una década de experiencia técnica en ductos, climatización (HVAC), aislamiento térmico, sheetrock y fontanería profesional.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Nuestra sede en Bahía de Montego brinda apoyo directo a complejos hoteleros, desarrolladores residenciales y proyectos comerciales e industriales.
          </p>

          <div className="mt-8 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink"><MapPin size={16} className="text-primary" aria-hidden="true" /> Dirección</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed text-slate-600">
                Half Moon Shopping Village<br />Unidad n.° 9 y 10, Rose Hall<br />Bahía de Montego, St. James
              </address>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink"><Phone size={16} className="text-primary" aria-hidden="true" /> Contacto directo</h3>
              <a href="tel:+18768263246" className="mt-2 block text-lg font-bold text-ink transition hover:text-primary">+1 (876) 826-3246</a>
              <span className="text-xs text-slate-500">Oficina: soporte e ingeniería</span>
            </div>
          </div>

          <a href="https://didusajamaica.com" target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-8`}>
            Visitar didusajamaica.com <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal direction="right" className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl bg-slate-200 shadow-2xl shadow-ink/10">
            <img
              src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=800&auto=format&fit=crop"
              alt="Resort en la costa de Jamaica"
              width={800}
              height={1000}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Creciendo juntos</span>
              <p className="mt-2 text-xl font-bold leading-snug sm:text-2xl">
                Comprometidos con el desarrollo de proyectos hoteleros y comerciales en el Caribe.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Container>
  </section>
);
