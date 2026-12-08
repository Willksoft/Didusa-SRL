
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Check, MapPin, Briefcase, Phone, Globe } from 'lucide-react';
import { useData } from '../context/DataContext';
import { slugify } from '../utils';
import { Reveal } from './Reveal';
import { AboutSection, WhyChooseUsSection } from './Features';
import { CtaBanner, BottomBanner, MapSection, StatsSection } from './Sections';
import { FEATURES, WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';
import { SEO } from './SEO';
import { ContactForm } from './ContactForm';
import { Fit, H2, Wrap } from './ui';

// Cabecera de página: título grande a la izquierda y la foto en una lámina biselada
export const PageHeader = ({ title, subtitle, bgImage }: { title: string, subtitle: string, bgImage: string }) => (
  <div className="bg-galv pb-14 pt-32 md:pb-20 md:pt-44">
    <Wrap>
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className={bgImage ? 'lg:col-span-7' : 'lg:col-span-10'}>
          <h1 className="display text-[clamp(2.3rem,5.4vw,5rem)] text-ducto">{title}</h1>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-acero">{subtitle}</p>
        </div>
        {bgImage && (
          <div className="lg:col-span-5">
            <div className="chamfer bg-chapa">
              <img src={bgImage} alt="" aria-hidden="true" width={900} height={600} {...({ fetchpriority: 'high' } as Record<string, string>)} className="aspect-[3/2] w-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </Wrap>
  </div>
);

export const AboutPageLogic = () => {
  const { pageHeaders } = useData();
  const header = pageHeaders['about'];

  return (
    <>
      <SEO 
        title={header.title} 
        description={header.subtitle} 
        image={header.bgImage}
        url="https://www.didusasrl.com/about"
      />
      <PageHeader title={header.title} subtitle={header.subtitle} bgImage={header.bgImage} />
      <AboutSection />
      <StatsSection />
      <WhyChooseUsSection />
      <BottomBanner />
    </>
  );
};

export const ServicesPageLogic = () => {
  const { services, pageHeaders } = useData();
  const header = pageHeaders['services'];

  return (
    <>
      <SEO
        title={header.title}
        description={header.subtitle}
        image={header.bgImage}
        url="https://www.didusasrl.com/services"
      />
      <PageHeader title={header.title} subtitle={header.subtitle} bgImage={header.bgImage} />
      <Fit tone="white" size="md" labelledBy="services-list-title">
        <Wrap>
          <h2 id="services-list-title" className="sr-only">Lista de servicios</h2>
          <ul className="border-t-2 border-ducto">
            {services.map((s, idx) => (
              <li key={s.id} className="border-b border-chapa py-12 md:py-16">
                <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="chamfer bg-chapa">
                      <img src={s.image} alt="" width={900} height={700} loading="lazy" className="aspect-[9/7] w-full object-cover" />
                    </div>
                  </div>
                  <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h3 className="display text-[clamp(1.7rem,3vw,2.6rem)]" style={{ fontStretch: '112%' }}>{s.title}</h3>
                    <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-acero">{s.description}</p>
                    {s.subcategories && s.subcategories.length > 0 && (
                      <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {s.subcategories.map((sub, i) => (
                          <li key={i} className="flex items-center gap-3 font-semibold text-ducto">
                            <span aria-hidden="true" className="h-1.5 w-3 flex-none bg-calor" /> {sub}
                          </li>
                        ))}
                      </ul>
                    )}
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-ducto mt-8">Solicitar cotización</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Wrap>
      </Fit>
      <CtaBanner />
      <BottomBanner />
    </>
  );
};

export const ProjectsPageLogic = () => {
  const { projects, pageHeaders } = useData();
  const header = pageHeaders['projects'];

  return (
    <>
      <SEO
        title={header.title}
        description={header.subtitle}
        image={header.bgImage}
        url="https://www.didusasrl.com/projects"
      />
      <PageHeader title={header.title} subtitle={header.subtitle} bgImage={header.bgImage} />
      <Fit tone="white" size="md" labelledBy="projects-list-title">
        <Wrap>
          <h2 id="projects-list-title" className="sr-only">Todos los proyectos</h2>
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.id}>
                <Link to={`/projects/${slugify(p.title)}`} className="group block">
                  <div className="chamfer overflow-hidden bg-chapa">
                    <img src={p.image} alt="" width={900} height={700} loading="lazy" className="reveal-clip aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <p className="mt-5 text-sm font-bold text-frio">{p.category}</p>
                  <h3 className="display mt-1 text-2xl" style={{ fontStretch: '112%' }}><span className="u-grow">{p.title}</span></h3>
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </Fit>
      <BottomBanner />
    </>
  );
};

export const ContactPageLogic = () => {
    const { pageHeaders } = useData();
    const header = pageHeaders['contact'];

    return (
    <>
        <SEO
            title={header.title}
            description={header.subtitle}
            image={header.bgImage}
            url="https://www.didusasrl.com/contact"
        />
        <PageHeader title={header.title} subtitle={header.subtitle} bgImage={header.bgImage} />
        <Fit tone="white" size="md" labelledBy="contact-offices-title">
            <Wrap>
                <div className="grid gap-14 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <h2 id="contact-offices-title" className="display text-3xl" style={{ fontStretch: '112%' }}>Nuestras oficinas</h2>
                        <div className="mt-8 border-t-2 border-ducto">
                            <section aria-labelledby="office-do" className="border-b border-chapa py-8">
                                <h3 id="office-do" className="display text-xl" style={{ fontStretch: '112%' }}>República Dominicana</h3>
                                <dl className="mt-4 space-y-4 text-acero">
                                    <div className="flex items-start gap-3">
                                        <dt className="mt-0.5 text-calor"><MapPin size={18} aria-hidden="true" /><span className="sr-only">Sede central</span></dt>
                                        <dd>Residencial Sol Bavaro, Av. Barceló, Punta Cana, República Dominicana. Servicio a nivel nacional e internacional.</dd>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <dt className="mt-0.5 text-calor"><Phone size={18} aria-hidden="true" /><span className="sr-only">Teléfonos</span></dt>
                                        <dd>
                                            <a className="link-line font-semibold text-ducto" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">{WHATSAPP_NUMBER} (WhatsApp)</a><br />
                                            <a className="link-line" href="tel:+18096628574">+1 (809) 662-8574</a>
                                        </dd>
                                    </div>
                                </dl>
                            </section>

                            <section aria-labelledby="office-jm" className="border-b border-chapa py-8">
                                <h3 id="office-jm" className="display text-xl" style={{ fontStretch: '112%' }}>Jamaica</h3>
                                <dl className="mt-4 space-y-4 text-acero">
                                    <div className="flex items-start gap-3">
                                        <dt className="mt-0.5 text-calor"><MapPin size={18} aria-hidden="true" /><span className="sr-only">Dirección</span></dt>
                                        <dd>Half Moon Shopping Village, Unidad n.° 9 y 10, Rose Hall, Bahía de Montego, St. James</dd>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <dt className="mt-0.5 text-calor"><Phone size={18} aria-hidden="true" /><span className="sr-only">Teléfono</span></dt>
                                        <dd><a className="link-line font-semibold text-ducto" href="tel:+18768263246">+1 (876) 826-3246</a></dd>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <dt className="mt-0.5 text-calor"><Globe size={18} aria-hidden="true" /><span className="sr-only">Sitio web</span></dt>
                                        <dd><a className="link-line font-semibold text-ducto" href="https://didusajamaica.com" target="_blank" rel="noopener noreferrer">didusajamaica.com</a></dd>
                                    </div>
                                </dl>
                            </section>

                            <section aria-labelledby="office-mail" className="border-b border-chapa py-8">
                                <h3 id="office-mail" className="display text-xl" style={{ fontStretch: '112%' }}>Correo corporativo</h3>
                                <p className="mt-4 flex items-start gap-3 text-acero">
                                    <Briefcase size={18} aria-hidden="true" className="mt-0.5 flex-none text-calor" />
                                    <a href="mailto:info@didusasrl.com" className="link-line break-all font-semibold text-ducto">info@didusasrl.com</a>
                                </p>
                            </section>
                        </div>
                    </div>
                    <div className="lg:col-span-7">
                        <ContactForm />
                    </div>
                </div>
            </Wrap>
        </Fit>
        <MapSection />
    </>
    );
};
