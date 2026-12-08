import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, Mail, Globe, Facebook, Instagram } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';

// Completar con las URL reales para mostrar los iconos. Vacío a propósito: antes apuntaban a "#".
const SOCIAL_LINKS: { label: string; href: string; Icon: typeof Facebook }[] = [
  // { label: 'Facebook de Didusa SRL', href: 'https://facebook.com/...', Icon: Facebook },
  // { label: 'Instagram de Didusa SRL', href: 'https://instagram.com/...', Icon: Instagram },
];

const Logo = ({ light = false }: { light?: boolean }) => (
  <span className="flex items-center gap-3">
    <svg aria-hidden="true" focusable="false" width="38" height="26" viewBox="0 0 50 30" fill="none">
      <path d="M5,12 Q15,2 25,12 T45,12" stroke="#16a5c8" strokeWidth="5" strokeLinecap="round" />
      <path d="M5,24 Q15,14 25,24 T45,24" stroke="#ff5a2c" strokeWidth="5" strokeLinecap="round" />
    </svg>
    <span className={`font-display text-xl font-black leading-none ${light ? 'text-white' : 'text-ducto'}`} style={{ fontStretch: '125%', letterSpacing: '-0.02em' }}>
      DIDUSA <span className="font-medium opacity-70">SRL</span>
    </span>
  </span>
);

const NAV = [
  { name: 'Inicio', path: '/' },
  { name: 'Servicios', path: '/services' },
  { name: 'Nosotros', path: '/about' },
  { name: 'Proyectos', path: '/projects' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contacto', path: '/contact' },
];

export const Navbar = () => {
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
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open || location.pathname !== '/' ? 'border-b border-chapa bg-galv/90 py-3 backdrop-blur-md' : 'bg-transparent py-5'}`}>
        <div className="wrap flex items-center justify-between gap-6">
          <Link to="/" aria-label="Didusa SRL, inicio" className="rounded-sm"><Logo /></Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.map(link => {
                const current = location.pathname === link.path;
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      aria-current={current ? 'page' : undefined}
                      className={`border-b-[3px] py-1 text-[0.95rem] font-bold transition-colors ${current ? 'border-calor text-ducto' : 'border-transparent text-acero hover:border-chapa hover:text-ducto'}`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-calor hidden !py-3 lg:inline-flex">
              <Phone size={16} aria-hidden="true" /> Pedir cotización
            </a>
            <button
              id="mobile-menu-button"
              type="button"
              className="-mr-2 p-2 text-ducto lg:hidden"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Principal (móvil)" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-chapa bg-galv px-5 pb-8 pt-4 sm:px-8 lg:hidden">
            <ul>
              {NAV.map(link => (
                <li key={link.path} className="border-b border-chapa">
                  <Link
                    to={link.path}
                    aria-current={location.pathname === link.path ? 'page' : undefined}
                    className={`display block py-4 text-3xl ${location.pathname === link.path ? 'text-calor' : 'text-ducto'}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-calor mt-8 w-full">
              <Phone size={18} aria-hidden="true" /> Pedir cotización por WhatsApp
            </a>
          </nav>
        )}
      </header>
    </>
  );
};

export const Footer = () => (
  <footer className="bg-ducto text-slate-300">
    <div className="wrap pb-10 pt-20">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white">
            Diseño e instalación de ductos, climatización, aislamiento y construcción ligera en República Dominicana y Jamaica.
          </p>
          {SOCIAL_LINKS.length > 0 && (
            <ul className="mt-8 flex gap-3" aria-label="Redes sociales">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center border border-slate-500 text-white transition hover:border-calor hover:bg-calor hover:text-ducto">
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-10 lg:col-span-4">
          <div>
            <h3 className="text-sm font-extrabold text-white">Compañía</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[['Inicio', '/'], ['Servicios', '/services'], ['Proyectos', '/projects'], ['Noticias', '/blog'], ['Contacto', '/contact'], ['Dossier corporativo', '/presentation']].map(([n, to]) => (
                <li key={to}><Link to={to} className="transition hover:text-white hover:underline hover:decoration-calor hover:decoration-2 hover:underline-offset-4">{n}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white">Servicios</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {['Ductos e instalación', 'Climatización (HVAC)', 'Aislamiento térmico', 'Sheetrock y plafones', 'Fontanería', 'Ventanas acústicas'].map(n => (
                <li key={n}><Link to="/services" className="transition hover:text-white hover:underline hover:decoration-calor hover:decoration-2 hover:underline-offset-4">{n}</Link></li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="space-y-8 text-sm lg:col-span-4">
          <div>
            <h3 className="text-sm font-extrabold text-white">República Dominicana</h3>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-lg font-bold text-white transition hover:text-calor">
              <Phone size={16} aria-hidden="true" /> {WHATSAPP_NUMBER}
            </a>
            <a href="tel:+18096628574" className="mt-1 block text-lg font-bold text-white transition hover:text-calor">+1 (809) 662-8574</a>
            <p className="mt-3 flex items-start gap-2"><MapPin size={16} className="mt-0.5 flex-none text-frio" aria-hidden="true" /> Residencial Sol Bavaro, Av. Barceló, Punta Cana</p>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white">Jamaica</h3>
            <a href="tel:+18768263246" className="mt-3 flex items-center gap-2 text-lg font-bold text-white transition hover:text-calor">
              <Phone size={16} aria-hidden="true" /> +1 (876) 826-3246
            </a>
            <p className="mt-3 flex items-start gap-2"><MapPin size={16} className="mt-0.5 flex-none text-frio" aria-hidden="true" /> Half Moon Shopping Village, Unidad n.° 9 y 10, Rose Hall, Bahía de Montego, St. James</p>
            <a href="https://didusajamaica.com" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-bold text-frio transition hover:text-white">
              <Globe size={16} aria-hidden="true" /> didusajamaica.com
            </a>
          </div>
          <a href="mailto:info@didusasrl.com" className="flex items-center gap-2 break-all transition hover:text-white"><Mail size={16} className="flex-none text-frio" aria-hidden="true" /> info@didusasrl.com</a>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-2 border-t border-slate-600 pt-8 text-sm text-slate-400 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Didusa SRL. Todos los derechos reservados.</p>
        <p>Desarrollado por Willksoft</p>
      </div>
    </div>
  </footer>
);
