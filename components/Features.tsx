'use client';
import { Img } from './Img';

import React from 'react';
import { Link } from './nav';
import { slugify } from '../utils';
import { FEATURES, ICON_MAP, WHATSAPP_NUMBER } from '../constants';
import { useData } from '../context/DataContext';
import { Fit, H2, Lead, Wrap } from './ui';

const DynamicIcon = ({ icon, className = 'h-6 w-6' }: { icon: string; className?: string }) => {
  const Icon = ICON_MAP[typeof icon === 'string' && ICON_MAP[icon] ? icon : 'Settings'];
  return <Icon className={className} aria-hidden="true" />;
};

/* ------------------------------------------------------------------ Nosotros */
const FICHA: [string, string][] = [
  ['Experiencia', 'Más de 10 años en el mercado dominicano'],
  ['Sede principal', 'Residencial Sol Bavaro, Av. Barceló, Punta Cana'],
  ['Sucursal', 'Half Moon Shopping Village, Montego Bay, Jamaica'],
  ['Atención', '24 horas, incluidas emergencias'],
  ['WhatsApp', WHATSAPP_NUMBER],
];

export const AboutSection = () => (
  <Fit id="about" tone="white" labelledBy="about-title">
    <Wrap>
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <H2 id="about-title">Diseños e instalaciones de ductos Didusa SRL</H2>
          <Lead className="mt-8">
            Somos una empresa dominicana líder en climatización (HVAC), aislamiento térmico, acabados técnicos y fontanería. Nos especializamos en soluciones integrales para proyectos residenciales, industriales y comerciales, con estándares internacionales de calidad y tecnologías innovadoras.
          </Lead>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to="/about" className="btn btn-ducto">Conocer la empresa</Link>
            <Link to="/projects" className="link-line">Ver proyectos</Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="chamfer bg-chapa">
            <Img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000&auto=format&fit=crop"
              alt="Equipo de Didusa SRL en una obra de instalación de ductos"
              width={1000}
              height={700}
              loading="lazy"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[10/7] w-full object-cover"
            />
          </div>
          <dl className="mt-8 border-t-2 border-ducto">
            {FICHA.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-chapa py-3.5 text-sm">
                <dt className="font-extrabold text-ducto">{term}</dt>
                <dd className="text-acero">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Wrap>
  </Fit>
);

/* ------------------------------------------------------------------ Servicios */
export const ServicesSection = () => {
  const { services } = useData();
  return (
    <Fit id="services" labelledBy="services-title">
      <Wrap>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <H2 id="services-title" small>Lo que instalamos y mantenemos</H2>
              <Lead className="mt-6">Soluciones técnicas para climatización, construcción ligera y fontanería.</Lead>
              <Link to="/services" className="btn btn-linea mt-8">Todos los servicios</Link>
            </div>
          </div>

          <ul className="border-t-2 border-ducto lg:col-span-8">
            {services.map(service => (
              <li key={service.id} className="border-b border-chapa">
                <Link to={`/services/${slugify(service.title)}`} className="group grid gap-6 py-8 sm:grid-cols-[11rem_1fr] md:grid-cols-[13rem_1fr] md:gap-9 md:py-10">
                  <div className="chamfer chamfer-sm self-start bg-chapa">
                    <Img src={service.image} alt="" width={400} height={300} loading="lazy" sizes="(min-width: 768px) 208px, 176px" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="display text-2xl md:text-3xl" style={{ fontStretch: '112%' }}>
                        <span className="u-grow">{service.title}</span>
                      </h3>
                      <DynamicIcon icon={service.icon} className="mt-1 h-7 w-7 flex-none text-frio" />
                    </div>
                    <p className="mt-3 max-w-[58ch] text-acero">{service.description}</p>
                    {service.subcategories && service.subcategories.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold text-ducto">
                        {service.subcategories.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span aria-hidden="true" className="h-1.5 w-3 bg-azul" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </Fit>
  );
};

/* ------------------------------------------------------------ Por qué Didusa */
export const WhyChooseUsSection = () => (
  <Fit tone="white" labelledBy="why-title">
    <Wrap>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <H2 id="why-title">Por qué elegir Didusa</H2>
          <Lead className="mt-6">Excelencia, seguridad e innovación en cada proyecto.</Lead>
        </div>
      </div>
      <ul className="mt-14 grid border-l border-t border-chapa sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, idx) => (
          <li key={idx} className="border-b border-r border-chapa p-7 md:p-9">
            <DynamicIcon icon={feature.icon} className="h-8 w-8 text-azul" />
            <h3 className="mt-6 text-xl font-extrabold text-ducto">{feature.title}</h3>
            <p className="mt-2 max-w-[40ch] text-acero">{feature.description}</p>
          </li>
        ))}
      </ul>
    </Wrap>
  </Fit>
);
