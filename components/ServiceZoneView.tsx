'use client';
import { Img } from './Img';
import React from 'react';
import { Link } from './nav';
import { useData } from '../context/DataContext';
import { ServiceItem } from '../types';
import { Zone, zonesFor } from '../lib/zones';
import { whatsappLink, WHATSAPP_NUMBER } from '../constants';
import { useLang, useT } from '../lib/i18n/context';
import { slugify } from '../utils';
import { Fit, H2, Lead, Wrap } from './ui';
import { useSteps, BottomBanner } from './Sections';

const es = {
  where: 'República Dominicana y Jamaica',
  projectsIn: (country: string) => `Proyectos de Didusa en ${country}`,
  completed: 'Proyectos realizados',
  breadcrumb: 'Migas de pan',
  services: 'Servicios',
  inZone: (zone: string) => ` en ${zone}`,
  intro: (service: string, where: string) => `Didusa SRL ofrece ${service} en ${where}.`,
  quote: 'Pedir cotización por WhatsApp',
  whyMatters: (zone: string) => `Por qué importa en ${zone}`,
  serving: (name: string, region: string, office: string) => `Atendemos proyectos en ${name} (${region}) desde ${office}, con visita técnica, diseño, instalación y mantenimiento.`,
  includes: 'Qué incluye',
  how: 'Cómo trabajamos',
  phase: (n: number) => `Fase ${n}: `,
  faq: 'Preguntas frecuentes',
  seeAll: 'Ver todos los proyectos',
  otherServicesZones: 'Otros servicios y zonas',
  zonesServed: 'Zonas donde trabajamos',
  serviceIn: (service: string, zone: string) => `${service} en ${zone}`,
  serviceElsewhere: (service: string) => `${service} en otras zonas`,
  otherServices: 'Otros servicios',
};
const en: typeof es = {
  where: 'the Dominican Republic and Jamaica',
  projectsIn: (country: string) => `Didusa projects in ${country}`,
  completed: 'Completed projects',
  breadcrumb: 'Breadcrumb',
  services: 'Services',
  inZone: (zone: string) => ` in ${zone}`,
  intro: (service: string, where: string) => `Didusa SRL provides ${service} in ${where}.`,
  quote: 'Request a quote on WhatsApp',
  whyMatters: (zone: string) => `Why it matters in ${zone}`,
  serving: (name: string, region: string, office: string) => `We serve projects in ${name} (${region}) from ${office}, with site visits, design, installation and maintenance.`,
  includes: 'What is included',
  how: 'How we work',
  phase: (n: number) => `Phase ${n}: `,
  faq: 'Frequently asked questions',
  seeAll: 'See all projects',
  otherServicesZones: 'Other services and zones',
  zonesServed: 'Zones we serve',
  serviceIn: (service: string, zone: string) => `${service} in ${zone}`,
  serviceElsewhere: (service: string) => `${service} in other zones`,
  otherServices: 'Other services',
};
const COPY = { es, en };

/** Nombres del país tal como pueden aparecer en la ubicación de una obra (ya normalizados: sin tildes y en minúsculas). */
const COUNTRY_NAMES: Record<Zone['country'], string[]> = { DO: ['republica dominicana', 'dominican republic'], JM: ['jamaica'] };

/** Página de un servicio, o de un servicio en una zona concreta (SEO local). */
export const ServiceZoneView = ({ service, zone }: { service: ServiceItem; zone?: Zone }) => {
  const { services, faqItems, projects } = useData();
  const t = useT(COPY);
  const steps = useSteps();
  const lang = useLang();
  const zones = zonesFor(lang);
  const slug = slugify(service.title);
  const where = zone ? `${zone.name}, ${zone.countryName}` : t.where;
  const others = services.filter((s) => s && slugify(s.title) !== slug);
  // Obras reales: en una página de zona se muestran primero las del mismo país.
  const norm = (t?: string) => (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const allProjects = projects.filter(Boolean);
  const inCountry = zone ? allProjects.filter((p) => COUNTRY_NAMES[zone.country].some((c) => norm(p.location).includes(c))) : [];
  const shownProjects = (inCountry.length ? inCountry : allProjects).slice(0, 3);
  const projectsTitle = inCountry.length ? t.projectsIn(lang === 'en' && zone!.country === 'DO' ? 'the Dominican Republic' : zone!.countryName) : t.completed;

  return (
    <>
      <div className="bg-galv pb-14 pt-32 md:pb-20 md:pt-44">
        <Wrap>
          <nav aria-label={t.breadcrumb} className="mb-8 text-sm font-semibold text-acero">
            <Link to="/services" className="hover:text-ducto">{t.services}</Link>
            {zone && <> <span aria-hidden="true">/</span> <Link to={`/services/${slug}`} className="hover:text-ducto">{service.title}</Link></>}
          </nav>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="display text-[clamp(2.2rem,5vw,4.6rem)] text-ducto">
                {service.title}{zone ? t.inZone(zone.name) : null}
              </h1>
              {/* Respuesta directa al inicio: la leen buscadores y asistentes de IA */}
              <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-acero">
                {t.intro(service.title.toLowerCase(), where)} {service.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={whatsappLink(lang)} target="_blank" rel="noopener noreferrer" className="btn btn-azul">{t.quote}</a>
                <a href="tel:+18292088107" className="btn btn-linea">{WHATSAPP_NUMBER}</a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="chamfer bg-chapa">
                <Img src={service.image} alt={`${service.title}${zone ? t.inZone(zone.name) : ''}`} sizes="(min-width: 1024px) 40vw, 100vw" width={900} height={600} {...({ fetchpriority: 'high' } as Record<string, string>)} className="aspect-[3/2] w-full object-cover" />
              </div>
            </div>
          </div>
        </Wrap>
      </div>

      {zone && (
        <Fit tone="white" size="md" labelledBy="zone-title">
          <Wrap>
            <H2 id="zone-title" small>{t.whyMatters(zone.name)}</H2>
            <Lead className="mt-6">{zone.context}</Lead>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-acero">
              {t.serving(zone.name, zone.region, zone.office)}
            </p>
          </Wrap>
        </Fit>
      )}

      {service.subcategories && service.subcategories.length > 0 && (
        <Fit tone={zone ? 'light' : 'white'} size="md" labelledBy="includes-title">
          <Wrap>
            <H2 id="includes-title" small>{t.includes}</H2>
            <ul className="mt-8 grid gap-x-10 gap-y-3 border-t-2 border-ducto pt-6 sm:grid-cols-2">
              {service.subcategories.map((sub) => (
                <li key={sub} className="flex items-center gap-3 text-lg font-semibold text-ducto">
                  <span aria-hidden="true" className="h-1.5 w-3 flex-none bg-azul" /> {sub}
                </li>
              ))}
            </ul>
          </Wrap>
        </Fit>
      )}

      <Fit tone={zone ? 'white' : 'light'} size="md" labelledBy="how-title">
        <Wrap>
          <H2 id="how-title" small>{t.how}</H2>
          <ol className="mt-8 grid gap-8 md:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ducto pt-5">
                <p className="display text-4xl text-chapa" aria-hidden="true">{i + 1}</p>
                <h3 className="mt-2 text-xl font-extrabold"><span className="sr-only">{t.phase(i + 1)}</span>{step.title}</h3>
                <p className="mt-2 text-acero">{step.text}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </Fit>

      {faqItems.length > 0 && (
        <Fit tone={zone ? 'light' : 'white'} size="md" labelledBy="faq-sz-title">
          <Wrap>
            <H2 id="faq-sz-title" small>{t.faq}</H2>
            <div className="mt-8 border-t-2 border-ducto">
              {faqItems.map((f, i) => (
                <details key={i} className="group border-b border-chapa py-5">
                  <summary className="cursor-pointer list-none text-lg font-bold text-ducto">{f.question}</summary>
                  <p className="mt-3 max-w-[62ch] text-acero">{f.answer}</p>
                </details>
              ))}
            </div>
          </Wrap>
        </Fit>
      )}

      {shownProjects.length > 0 && (
        <Fit tone={zone ? 'white' : 'light'} size="md" labelledBy="projects-sz-title">
          <Wrap>
            <H2 id="projects-sz-title" small>{projectsTitle}</H2>
            <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {shownProjects.map((p) => (
                <li key={p.title}>
                  <Link to={`/projects/${slugify(p.title)}`} className="group block">
                    <div className="chamfer overflow-hidden bg-chapa">
                      <Img src={p.image} alt="" width={900} height={700} loading="lazy" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                    </div>
                    <p className="mt-5 text-sm font-bold text-azul">{p.category}{p.location ? `, ${p.location}` : ''}</p>
                    <h3 className="display mt-1 text-2xl" style={{ fontStretch: '112%' }}><span className="u-grow">{p.title}</span></h3>
                  </Link>
                  {p.scope && p.scope.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-acero">
                      {p.scope.slice(0, 3).map((item) => (
                        <li key={item} className="flex gap-2.5"><span aria-hidden="true" className="mt-[0.6em] h-1 w-2.5 flex-none bg-azul" /><span>{item.trim()}</span></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-10"><Link to="/projects" className="link-line font-bold">{t.seeAll}</Link></p>
          </Wrap>
        </Fit>
      )}

      <Fit tone={zone && shownProjects.length > 0 ? 'light' : 'white'} size="md" labelledBy="related-sz-title">
        <Wrap>
          <H2 id="related-sz-title" small>{zone ? t.otherServicesZones : t.zonesServed}</H2>
          {zone ? (
            <>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((s) => (
                  <li key={s.title}><Link to={`/services/${slugify(s.title)}/${zone.slug}`} className="link-line">{t.serviceIn(s.title, zone.name)}</Link></li>
                ))}
              </ul>
              <p className="mt-8 text-sm font-bold text-acero">{t.serviceElsewhere(service.title)}</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {zones.filter((z) => z.slug !== zone.slug).map((z) => (
                  <li key={z.slug}><Link to={`/services/${slug}/${z.slug}`} className="link-line">{z.name}</Link></li>
                ))}
              </ul>
            </>
          ) : (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {zones.map((z) => (
                <li key={z.slug}><Link to={`/services/${slug}/${z.slug}`} className="link-line">{t.serviceIn(service.title, z.name)}</Link></li>
              ))}
            </ul>
          )}
          {!zone && others.length > 0 && (
            <>
              <p className="mt-10 text-sm font-bold text-acero">{t.otherServices}</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {others.map((s) => (<li key={s.title}><Link to={`/services/${slugify(s.title)}`} className="link-line">{s.title}</Link></li>))}
              </ul>
            </>
          )}
        </Wrap>
      </Fit>
      <BottomBanner />
    </>
  );
};
