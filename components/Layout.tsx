'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Mail, Globe, Facebook, Instagram } from 'lucide-react';
import { Link, useLocation } from './nav';
import { whatsappLink, WHATSAPP_NUMBER } from '../constants';
import { useData } from '../context/DataContext';
import { slugify } from '../utils';
import { zonesFor } from '../lib/zones';
import { useLang, useT } from '../lib/i18n/context';
import { LanguageSwitcher } from './LanguageSwitcher';

// Completar con las URL reales para mostrar los iconos. Vacío a propósito: antes apuntaban a "#".
const SOCIAL_LINKS: { label: string; href: string; Icon: typeof Facebook }[] = [
  // { label: 'Facebook de Didusa SRL', href: 'https://facebook.com/...', Icon: Facebook },
  // { label: 'Instagram de Didusa SRL', href: 'https://instagram.com/...', Icon: Instagram },
];

const Logo = ({ light = false }: { light?: boolean }) => (
  <span className="flex items-center gap-3">
    <svg aria-hidden="true" focusable="false" width="38" height="26" viewBox="0 0 50 30" fill="none">
      <path d="M5,12 Q15,2 25,12 T45,12" stroke="#00a8e8" strokeWidth="5" strokeLinecap="round" />
      <path d="M5,24 Q15,14 25,24 T45,24" stroke="#0069b8" strokeWidth="5" strokeLinecap="round" />
    </svg>
    <span className={`font-display text-xl font-black leading-none ${light ? 'text-white' : 'text-ducto'}`} style={{ fontStretch: '125%', letterSpacing: '-0.02em' }}>
      DIDUSA <span className="font-medium opacity-70">SRL</span>
    </span>
  </span>
);

const es = {
  brandHome: 'Didusa SRL, inicio',
  skip: 'Saltar al contenido',
  navMain: 'Principal',
  navMobile: 'Principal (móvil)',
  quote: 'Pedir cotización',
  quoteWa: 'Pedir cotización por WhatsApp',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  cta: '¿Tiene un proyecto en mente?',
  ctaWa: 'Cotizar por WhatsApp',
  blurb: 'Diseño e instalación de ductos, climatización, aislamiento y construcción ligera en República Dominicana y Jamaica. Atención las 24 horas.',
  social: 'Redes sociales',
  footerNav: 'Pie de página',
  company: 'Compañía',
  news: 'Noticias',
  dossier: 'Dossier corporativo',
  servicesTitle: 'Servicios',
  zones: 'Zonas de servicio',
  rdTitle: 'República Dominicana · Sede central',
  jmTitle: 'Jamaica · Montego Bay',
  jmAddress: 'Half Moon Shopping Village, Unidad n.° 9 y 10, Rose Hall, Bahía de Montego, St. James',
  rights: 'Todos los derechos reservados.',
  privacy: 'Política de privacidad',
  terms: 'Términos de uso',
  dev: 'Desarrollado por Willksoft',
  nHome: 'Inicio',
  nServices: 'Servicios',
  nAbout: 'Nosotros',
  nProjects: 'Proyectos',
  nBlog: 'Blog',
  nContact: 'Contacto',
};
const en: typeof es = {
  brandHome: 'Didusa SRL, home',
  skip: 'Skip to content',
  navMain: 'Main',
  navMobile: 'Main (mobile)',
  quote: 'Request a quote',
  quoteWa: 'Request a quote on WhatsApp',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  cta: 'Have a project in mind?',
  ctaWa: 'Quote on WhatsApp',
  blurb: 'Duct design and installation, HVAC, thermal insulation and light construction in the Dominican Republic and Jamaica. Support 24/7.',
  social: 'Social media',
  footerNav: 'Footer',
  company: 'Company',
  news: 'News',
  dossier: 'Corporate presentation',
  servicesTitle: 'Services',
  zones: 'Areas we serve',
  rdTitle: 'Dominican Republic · Headquarters',
  jmTitle: 'Jamaica · Montego Bay',
  jmAddress: 'Half Moon Shopping Village, Unit 9 & 10, Rose Hall, Montego Bay, St. James',
  rights: 'All rights reserved.',
  privacy: 'Privacy policy',
  terms: 'Terms of use',
  dev: 'Developed by Willksoft',
  nHome: 'Home',
  nServices: 'Services',
  nAbout: 'About us',
  nProjects: 'Projects',
  nBlog: 'Blog',
  nContact: 'Contact',
};
const COPY = { es, en };

const NAV = [
  { key: 'nHome', path: '/' },
  { key: 'nServices', path: '/services' },
  { key: 'nAbout', path: '/about' },
  { key: 'nProjects', path: '/projects' },
  { key: 'nBlog', path: '/blog' },
  { key: 'nContact', path: '/contact' },
] as const;

export const Navbar = () => {
  const lang = useLang();
  const t = useT(COPY);
  const wa = whatsappLink(lang);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.getElementById('mobile-menu-button')?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <a href="#contenido" className="skip-link">{t.skip}</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b border-chapa bg-white/95 py-3 backdrop-blur-md`}>
        <div className="wrap flex items-center justify-between gap-6">
          <Link to="/" aria-label={t.brandHome} className="rounded-sm"><Logo /></Link>

          <nav aria-label={t.navMain} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.map(link => {
                const current = location.pathname === link.path;
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      aria-current={current ? 'page' : undefined}
                      className={`border-b-[3px] py-1 text-[0.95rem] font-bold transition-colors ${current ? 'border-azul text-ducto' : 'border-transparent text-acero hover:border-chapa hover:text-ducto'}`}
                    >
                      {t[link.key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            <LanguageSwitcher compact className="lg:hidden" />
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-azul hidden !py-3 lg:inline-flex">
              <Phone size={16} aria-hidden="true" /> {t.quote}
            </a>
            <button
              id="mobile-menu-button"
              type="button"
              className="-mr-2 p-2 text-ducto lg:hidden"
              aria-label={open ? t.closeMenu : t.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label={t.navMobile} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-chapa bg-galv px-5 pb-8 pt-4 sm:px-8 lg:hidden">
            <ul>
              {NAV.map(link => (
                <li key={link.path} className="border-b border-chapa">
                  <Link
                    to={link.path}
                    aria-current={location.pathname === link.path ? 'page' : undefined}
                    className={`display block py-4 text-3xl ${location.pathname === link.path ? 'text-azul' : 'text-ducto'}`}
                  >
                    {t[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-azul mt-8 w-full">
              <Phone size={18} aria-hidden="true" /> {t.quoteWa}
            </a>
          </nav>
        )}
      </header>
    </>
  );
};

const FooterTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 className="border-b border-white/20 pb-3 text-sm font-extrabold text-white">{children}</h3>
);
const footerLink = 'inline-block py-1 transition hover:text-white hover:underline hover:decoration-frio hover:decoration-2 hover:underline-offset-4';

export const Footer = () => {
  const { services } = useData();
  const lang = useLang();
  const t = useT(COPY);
  const wa = whatsappLink(lang);
  const zones = zonesFor(lang);
  const firstService = services[0] ? slugify(services[0].title) : 'diseno-e-instalacion-de-ductos';
  return (
    <footer className="bg-ducto text-slate-300">
      {/* Llamada a la acción */}
      <div className="border-b border-white/15">
        <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <p className="display text-2xl text-white md:text-3xl" style={{ fontStretch: '112%' }}>{t.cta}</p>
          <div className="flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-frio"><Phone size={18} aria-hidden="true" /> {t.ctaWa}</a>
            <a href="mailto:info@didusasrl.com" className="btn btn-linea-claro"><Mail size={18} aria-hidden="true" /> info@didusasrl.com</a>
          </div>
        </div>
      </div>

      <div className="wrap pb-24 pt-14">{/* el margen inferior deja libre la esquina del botón fijo de WhatsApp */}
        {/* Marca y enlaces */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm leading-relaxed text-slate-300">
              {t.blurb}
            </p>
            {SOCIAL_LINKS.length > 0 && (
              <ul className="mt-6 flex gap-3" aria-label={t.social}>
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center border border-slate-500 text-white transition hover:border-frio hover:bg-frio hover:text-ducto">
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label={t.footerNav} className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <FooterTitle>{t.company}</FooterTitle>
              <ul className="mt-4 space-y-1 text-sm">
                {[[t.nHome, '/'], [t.nAbout, '/about'], [t.nProjects, '/projects'], [t.news, '/blog'], [t.nContact, '/contact'], [t.dossier, '/presentation']].map(([n, to]) => (
                  <li key={to}><Link to={to} className={footerLink}>{n}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <FooterTitle>{t.servicesTitle}</FooterTitle>
              <ul className="mt-4 space-y-1 text-sm">
                {services.filter(Boolean).map((s) => (
                  <li key={s.title}><Link to={`/services/${slugify(s.title)}`} className={footerLink}>{s.title}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <FooterTitle>{t.zones}</FooterTitle>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 space-y-0 text-sm sm:block sm:space-y-1">
                {zones.slice(0, 8).map((z) => (
                  <li key={z.slug}><Link to={`/services/${firstService}/${z.slug}`} className={footerLink}>{z.name}</Link></li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Oficinas */}
        <div className="mt-14 grid gap-px bg-white/15 md:grid-cols-2">
          <section aria-labelledby="footer-rd" className="bg-ducto py-8 md:pr-10">
            <h3 id="footer-rd" className="display text-lg text-white" style={{ fontStretch: '112%' }}>{t.rdTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 flex-none text-frio" aria-hidden="true" /><span>Residencial Sol Bavaro, Av. Barceló, Punta Cana</span></li>
              <li className="flex items-center gap-3"><Phone size={16} className="flex-none text-frio" aria-hidden="true" /><a href={wa} target="_blank" rel="noopener noreferrer" className="font-bold text-white transition hover:text-frio">{WHATSAPP_NUMBER} (WhatsApp)</a></li>
              <li className="flex items-center gap-3"><Phone size={16} className="flex-none text-frio" aria-hidden="true" /><a href="tel:+18096628574" className="font-bold text-white transition hover:text-frio">+1 (809) 662-8574</a></li>
            </ul>
          </section>
          <section aria-labelledby="footer-jm" className="bg-ducto py-8 md:pl-10">
            <h3 id="footer-jm" className="display text-lg text-white" style={{ fontStretch: '112%' }}>{t.jmTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 flex-none text-frio" aria-hidden="true" /><span>{t.jmAddress}</span></li>
              <li className="flex items-center gap-3"><Phone size={16} className="flex-none text-frio" aria-hidden="true" /><a href="tel:+18768263246" className="font-bold text-white transition hover:text-frio">+1 (876) 826-3246</a></li>
              <li className="flex items-center gap-3"><Globe size={16} className="flex-none text-frio" aria-hidden="true" /><a href="https://didusajamaica.com" target="_blank" rel="noopener noreferrer" className="font-bold text-frio transition hover:text-white">didusajamaica.com</a></li>
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-slate-400 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Didusa SRL. {t.rights}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link to="/privacidad" className="underline-offset-4 transition hover:text-white hover:underline">{t.privacy}</Link></li>
            <li><Link to="/terminos" className="underline-offset-4 transition hover:text-white hover:underline">{t.terms}</Link></li>
          </ul>
          <LanguageSwitcher className="!min-h-0 text-slate-400 hover:!text-white" />
          <p>{t.dev}</p>
        </div>
      </div>
    </footer>
  );
};
