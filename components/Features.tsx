import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { FEATURES, ICON_MAP } from '../constants';
import { useData } from '../context/DataContext';
import { Reveal } from './Reveal';
import { Container, Eyebrow, SectionHeading, btnPrimary, btnGhost } from './ui';

const DynamicIcon = ({ icon, className = 'w-6 h-6' }: { icon: string; className?: string }) => {
  // Fallback to Settings if the stored icon name is unknown
  const IconComponent = ICON_MAP[typeof icon === 'string' && ICON_MAP[icon] ? icon : 'Settings'];
  return <IconComponent className={className} aria-hidden="true" />;
};

export const AboutSection = () => (
  <section id="about" className="bg-white py-20 md:py-28">
    <Container>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal direction="left" className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl bg-slate-200 shadow-2xl shadow-ink/10">
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000&auto=format&fit=crop"
              alt="Equipo de Didusa SRL en una obra de instalación de ductos"
              width={1000}
              height={1250}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-ink p-6 text-white shadow-2xl sm:right-8">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-extrabold tracking-tight">10+</span>
              <span className="text-sm font-semibold text-secondary">años</span>
            </div>
            <p className="mt-1 max-w-[12rem] text-xs leading-snug text-slate-300">liderando el mercado dominicano de climatización.</p>
          </div>
        </Reveal>

        <Reveal direction="right" className="lg:col-span-6">
          <Eyebrow>Sobre nosotros</Eyebrow>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            Ingeniería de ductos y climatización que se nota en cada proyecto
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            Somos una empresa dominicana líder en climatización (HVAC), aislamiento térmico, acabados técnicos y fontanería. Ofrecemos soluciones integrales para proyectos residenciales, industriales y comerciales.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              'Estándares internacionales de calidad en cada instalación',
              'Proyectos hoteleros, comerciales, industriales y residenciales',
              'Tecnologías innovadoras y equipo técnico especializado',
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/about" className={btnPrimary}>Conocer Didusa <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link to="/projects" className={btnGhost}>Ver proyectos</Link>
          </div>
        </Reveal>
      </div>
    </Container>
  </section>
);

export const ServicesSection = () => {
  const { services } = useData();

  return (
    <section id="services" className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Lo que hacemos"
          title="Servicios técnicos de principio a fin"
          description="Soluciones especializadas para climatización, construcción ligera y fontanería."
          action={<Link to="/services" className={btnGhost}>Todos los servicios <ArrowRight size={16} aria-hidden="true" /></Link>}
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <li key={service.id} className="flex">
              <Reveal delay={idx * 80} className="flex w-full">
                <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-ink/10">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                    <img
                      src={service.image}
                      alt=""
                      width={600}
                      height={450}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow-md">
                      <DynamicIcon icon={service.icon} />
                    </div>
                    <span aria-hidden="true" className="absolute bottom-3 right-4 text-5xl font-extrabold leading-none text-white/80 drop-shadow">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold leading-snug text-ink">{service.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                    {service.subcategories && (
                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                        {service.subcategories.slice(0, 4).map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <Check className="mt-0.5 h-4 w-4 flex-none text-secondary" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link to="/services" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-primary after:absolute after:inset-0 hover:gap-3 transition-all">
                      Ver detalles <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export const WhyChooseUsSection = () => (
  <section className="bg-white py-20 md:py-28">
    <Container>
      <SectionHeading
        eyebrow="Nuestros valores"
        title="Por qué elegir Didusa"
        description="Comprometidos con la excelencia, la seguridad y la innovación en cada proyecto."
        align="center"
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, idx) => (
          <li key={idx} className="flex">
            <Reveal delay={idx * 60} className="flex w-full">
              <div className="w-full rounded-2xl border border-slate-200 bg-surface p-7 transition hover:border-primary/30 hover:bg-white hover:shadow-lg hover:shadow-ink/5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/25">
                  <DynamicIcon icon={feature.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);
