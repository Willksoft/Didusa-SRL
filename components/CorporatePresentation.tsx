'use client';

import React, { useState, useEffect } from 'react';
import { Link } from './nav';
import { useT, useLang } from '../lib/i18n/context';
import { whatsappLink } from '../constants';
import { 
  ArrowLeft, 
  ArrowRight, 
  Printer, 
  Layers, 
  Compass, 
  Wrench, 
  Award, 
  Target, 
  Eye, 
  Droplet,
  CheckCircle2, 
  Phone, 
  MapPin, 
  Mail, 
  Globe, 
  Building2, 
  Wind, 
  ShieldCheck,
  Activity,
  FileText,
  UserCheck,
  Briefcase
} from 'lucide-react';

// Textos de la interfaz / UI copy: es is the default language, the other one is the translation.
const es = {
  back: "Volver a la Web",
  deckTitle: "Presentación Corporativa",
  slideshow: "Diapositivas",
  viewAll: "Ver Todo (Imprimible)",
  print: "Imprimir Presentación (11\" x 8.5\")",
  pageOf: (n: number, total: number) => `PÁGINA ${n} DE ${total} · Presentación de Exportación`,
  prev: "Diapositiva Anterior",
  next: "Siguiente Diapositiva",
  dossier: "Dossier de Presentación",
  tagline: "Punta Cana & Jamaica",
  coverKicker: "Operaciones de Ingeniería de Ductos",
  coverA: "PRESENTACIÓN",
  coverB: "CORPORATIVA EMPRESARIAL",
  coverText: "Líderes internacionales en el diseño, prefabricación e instalación de ductos galvanizados, climatización industrial (HVAC), y proyectos de envergadura en la República Dominicana y Jamaica.",
  locBavaro: "Ubicación Bavaro",
  locJamaica: "Operaciones Jamaica",
  puntaCana: "Punta Cana, Rep. Dom.",
  montego: "Montego Bay, Jamaica",
  profileTag: "Perfil & Alcance Técnico",
  whoWeAre: "Quiénes Somos",
  aboutText: "Somos una firma de ingeniería encargada de dar soluciones electromecánicas y de climatización premium. Nos caracterizamos por un robusto equipo de técnicos y por brindar un servicio que cumple los estándares ASHRAE. Nuestra presencia se extiende desde República Dominicana hasta el Caribe angloparlante.",
  fpTitle: "Proyección en Jamaica",
  fpBefore: "Consolidados como un actor de confianza internacional, destacando nuestra participación clave en las instalaciones del complejo hotelero ",
  fpStrong: "Secrets & Breathless Resorts en Montego Bay, Jamaica",
  fpAfter: ".",
  mission: "Misión",
  missionText: "Brindar soluciones de ductería y aire acondicionado con la más alta precisión técnica para garantizar confort y máxima eficiencia de flujo.",
  vision: "Visión",
  visionText: "Ser el referente indiscutible de ingeniería electromecánica en el Caribe, llevando el sello de calidad dominicano a los mercados internacionales.",
  img1Alt: "Duct-installation work",
  strategic: "Presencia Estratégica",
  strategicText: "Sede central en Residencial Sol Bavaro, Punta Cana, respaldando una red logística internacional.",
  foot2a: "Residencial Sol Bavaro, Av. Barceló, Punta Cana · RD",
  foot2b: "Garantía sin Fronteras",
  s3Title: "Especialidades Mecánicas",
  part1: "PORTAFOLIO DE SERVICIOS · PARTE I",
  foot3a: "Didusa S.R.L. · Punta Cana & Jamaica (Secrets Resorts)",
  foot3b: "Ingeniería Electromecánica de Clase Mundial",
  s4Title: "Ingeniería Complementaria",
  part2: "PORTAFOLIO DE SERVICIOS · PARTE II",
  foot4a: "Proyectos con Calidad Certificada · DIDUSA S.R.L.",
  foot4b: "Asistencia Personalizada 24/7",
  s5Title: "Impacto Internacional & Contacto",
  s5Tag: "Presencia en RD y Jamaica",
  keySectors: "Sectores Clave",
  keyH: "Infraestructuras Hoteleras y Comerciales",
  sectors: ["Complejos Hoteleros", "Secrets & Breathless Jamaica", "Hospitales y Clínicas", "Obras de Lujo en Punta Cana", "Centros Comerciales", "Industrias de Bebidas y Alimentos", "Oficinas de Negocios", "Constructoras Nacionales"],
  hlTitle: "Proyecto Destacado en Jamaica",
  hlBefore: "Orgullosamente responsables de las instalaciones de conductos del majestuoso ",
  hlStrong: "Secrets & Breathless Resorts Montego Bay, Jamaica",
  hlAfter: ".",
  guarantee: "Garantía DIDUSA",
  guaranteeText: "En DISEÑO E INSTALACIONES DE DUCTO DIDUSA S.R.L. diseñamos ductos que reducen la fricción del aire, ayudando a disminuir sustancialmente los costos de energía eléctrica en grandes hoteles.",
  labOffice: "Sede Central",
  officeSub: "Residencial Sol Bavaro, Av. Barceló",
  labEmail: "Ingeniero Principal",
  labPhone: "Móvil Central RD",
  labWa: "Soporte WhatsApp",
  foot5a: "didusasrl.com · Excelencia en Climatización & Ductería 2026",
  foot5b: "Punta Cana & Jamaica",
  goTo: (n: number) => `Ir a la Página ${n}`,
  areaWord: "ÁREA",
  companyProfile: "Presentación de la Empresa",
  pageWord: "Pág.",
  cards3: [
    { title: "Fabricación de Ductos", sub: "Lámina galvanizada de alta especificación.", alt: "Ductos Galvanizados DIDUSA", items: ["Ductos circulares y spiro", "Sistemas de extracción de cocina", "Ventilación mecánica forzada", "Aislamiento de fibra de vidrio", "Balanceo de caudal y entrega"] },
    { title: "HVAC & Climatización", sub: "Sistemas de enfriamiento masivo.", alt: "Equipos de Climatización", items: ["U.M.A. (Unidad de Manejo de Aire)", "Enfriadoras de agua (Chillers)", "Tecnologías inverter de alta eficiencia", "Climatización hermética hospitalaria", "Filtros HEPA y sanidad ambiental"] },
    { title: "Representantes de TRANE", sub: "Suministros con respaldo líder.", alt: "Auditoría e Infraestructura", items: ["Venta de equipos certificados", "Instalación y puesta en marcha oficial", "Garantías TRANE de fábrica directa", "Ingeniería con software de carga térmica", "Soporte de repuestos originales"] },
  ],
  cards4: [
    { title: "Fontanería Comercial", sub: "Tuberías e impulsiones hidráulicas.", alt: "Tuberías y Redes de Agua", items: ["Distribución de agua fría y caliente", "Sistemas de retorno y calderas", "Redes sanitarias completas", "Instalación de bombas y reguladores", "Sistemas contra incendios comerciales"] },
    { title: "Diseño de Planos", sub: "Estudios electromecánicos CAD/BIM.", alt: "Planos Electromecánicos", items: ["Planos HVAC detallados", "Cálculos de conductos e inyección", "Estudios de carga y simulación térmica", "Supervisión de obra presencial", "Diseño de plantas hidromecánicas"] },
    { title: "Mantenimiento General", sub: "Protegiendo la vida de sus activos.", alt: "Mantenimiento de ductos y aires", items: ["Planes preventivos para hoteles", "Limpiezas químicas de ducterías", "Descontaminación con luz ultravioleta", "Mantenimiento correctivo express", "Medición de calidad de aire"] },
  ],
};
const en: typeof es = {
  back: "Back to Website",
  deckTitle: "Corporate Presentation",
  slideshow: "Slideshow",
  viewAll: "View All (Printable)",
  print: "Print Presentation (11\" x 8.5\")",
  pageOf: (n: number, total: number) => `PAGE ${n} OF ${total} · Company Deck`,
  prev: "Previous Slide",
  next: "Next Slide",
  dossier: "Presentation Dossier",
  tagline: "Punta Cana & Jamaica",
  coverKicker: "Duct Engineering Operations",
  coverA: "CORPORATE",
  coverB: "BUSINESS PRESENTATION",
  coverText: "International leaders in the design, prefabrication and installation of galvanized ductwork, industrial HVAC and large-scale projects in the Dominican Republic and Jamaica.",
  locBavaro: "Bavaro Location",
  locJamaica: "Jamaica Operations",
  puntaCana: "Punta Cana, Dom. Rep.",
  montego: "Montego Bay, Jamaica",
  profileTag: "Technical Profile & Scope",
  whoWeAre: "Who We Are",
  aboutText: "We are an engineering firm delivering premium electromechanical and air conditioning solutions. We stand out for a robust team of technicians and a service that meets ASHRAE standards. Our presence extends from the Dominican Republic to the English-speaking Caribbean.",
  fpTitle: "Jamaica Footprint",
  fpBefore: "Established as a trusted international player, with a key role in the ductwork installations at the ",
  fpStrong: "Secrets & Breathless Resorts in Montego Bay, Jamaica",
  fpAfter: " hotel complex.",
  mission: "Mission",
  missionText: "To deliver ductwork and air conditioning solutions with the highest technical precision, ensuring comfort and maximum airflow efficiency.",
  vision: "Vision",
  visionText: "To be the undisputed benchmark in electromechanical engineering in the Caribbean, taking Dominican quality to international markets.",
  img1Alt: "Duct installation work",
  strategic: "Strategic Presence",
  strategicText: "Headquarters at Residencial Sol Bavaro, Punta Cana, backing an international logistics network.",
  foot2a: "Residencial Sol Bavaro, Av. Barceló, Punta Cana · DR",
  foot2b: "Quality Without Borders",
  s3Title: "Mechanical Specialties",
  part1: "SERVICE PORTFOLIO · PART I",
  foot3a: "Didusa S.R.L. · Punta Cana & Jamaica (Secrets Resorts)",
  foot3b: "World-Class Electromechanical Engineering",
  s4Title: "Complementary Engineering",
  part2: "SERVICE PORTFOLIO · PART II",
  foot4a: "Certified Quality Projects · DIDUSA S.R.L.",
  foot4b: "Personalized 24/7 Customer Care",
  s5Title: "International Scope & Contact",
  s5Tag: "Present in DR & Jamaica",
  keySectors: "Key Sectors",
  keyH: "Hotel and Commercial Infrastructure",
  sectors: ["Luxury Hotels & Resorts", "Secrets & Breathless Jamaica", "Hospitals & Clinics", "Luxury Projects in Punta Cana", "Shopping Centers", "Food & Beverage Industries", "Business Offices", "National Construction Firms"],
  hlTitle: "Highlight Project in Jamaica",
  hlBefore: "Proudly responsible for the ductwork installations at the majestic ",
  hlStrong: "Secrets & Breathless Resorts Montego Bay, Jamaica",
  hlAfter: ".",
  guarantee: "The DIDUSA Guarantee",
  guaranteeText: "At DISEÑO E INSTALACIONES DE DUCTO DIDUSA S.R.L. we design ducts that reduce air friction, helping substantially cut electricity costs in large hotels.",
  labOffice: "Headquarters",
  officeSub: "Residencial Sol Bavaro, Av. Barceló",
  labEmail: "Lead Engineer",
  labPhone: "Main Mobile (DR)",
  labWa: "WhatsApp Support",
  foot5a: "didusasrl.com · Excellence in Air Conditioning & Ductwork 2026",
  foot5b: "Punta Cana & Jamaica",
  goTo: (n: number) => `Go to Page ${n}`,
  areaWord: "AREA",
  companyProfile: "Company Profile",
  pageWord: "Page",
  cards3: [
    { title: "Duct Fabrication", sub: "High-specification galvanized sheet metal.", alt: "DIDUSA galvanized ducts", items: ["Circular and spiral spiro ductwork", "Commercial kitchen exhaust systems", "Forced mechanical ventilation", "Fiberglass thermal insulation", "Airflow balancing and certification"] },
    { title: "HVAC & Air Conditioning", sub: "Large-scale cooling systems.", alt: "Air conditioning equipment", items: ["Air Handling Units (A.H.U.)", "Chilled water chillers", "High-efficiency inverter technology", "Sealed hospital-grade climate control", "HEPA filters and indoor air quality"] },
    { title: "TRANE Representatives", sub: "Supplies backed by an industry leader.", alt: "TRANE certified machinery", items: ["Certified equipment sales", "Official installation and startup", "Direct-from-factory TRANE warranties", "Engineering with thermal load software", "Genuine spare parts support"] },
  ],
  cards4: [
    { title: "Commercial Plumbing", sub: "Piping and hydraulic pumping lines.", alt: "Water pipes and networks", items: ["Hot and cold water distribution", "Return loops and boiler systems", "Complete sanitary networks", "Pump and regulator installation", "Commercial fire protection systems"] },
    { title: "Blueprint Design", sub: "CAD/BIM electromechanical studies.", alt: "Electromechanical blueprints", items: ["Detailed HVAC drawings", "Ductwork and air distribution calculations", "Load studies and thermal simulation", "On-site construction supervision", "Hydromechanical plant design"] },
    { title: "General Maintenance", sub: "Protecting the life of your assets.", alt: "Duct and air conditioning maintenance", items: ["Preventive maintenance plans for hotels", "Chemical duct cleaning", "Ultraviolet light decontamination", "Express corrective maintenance", "Air quality measurement"] },
  ],
};

const COPY = { es, en };

export const CorporatePresentation = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'slide' | 'all'>('slide'); // 'slide' for presentation mode, 'all' for print/scroll list

  const lang = useLang();
  const t = useT(COPY);
  const WHATSAPP_LINK = whatsappLink(lang);
  const EMAIL_CONTACT = "info@didusasrl.com";
  const MAIN_PHONE = "+1 (809) 662-8574";

  // Prevent parent scroll from disrupting single slide view
  useEffect(() => {
    if (viewMode === 'slide') {
      document.body.classList.add('overflow-hidden-desktop');
    } else {
      document.body.classList.remove('overflow-hidden-desktop');
    }
    return () => {
      document.body.classList.remove('overflow-hidden-desktop');
    };
  }, [viewMode]);

  const slidesCount = 5;

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slidesCount);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slidesCount) % slidesCount);
  };

  // Keyboard controls for slides
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'slide') return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans select-none antialiased print:bg-white print:text-black">
      {/* Dynamic Style block for precise print control and desktop scroll locks */}
      <style>{`
        @media print {
          html, body {
            background-color: #ffffff !important;
            color: #000000 !important;
            margin: 0 !important;
            padding: 0 !important;
            font-size: 11pt !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .print-slide {
            width: 11in !important;
            height: 8.5in !important;
            page-break-after: always !important;
            page-break-inside: avoid !important;
            break-after: page !important;
            margin: 0 !important;
            border: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            background-color: #ffffff !important;
            color: #000000 !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            position: relative !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
            padding: 1in !important;
          }
        }
        @media (min-width: 1024px) {
          .overflow-hidden-desktop {
            overflow: hidden;
            height: 100vh;
          }
        }
        /* Lock aspect ratio in desktop slideshow to perfectly match 11x8.5 letter paper in landscape */
        .landscape-slide-frame {
          aspect-ratio: 11 / 8.5;
          max-height: calc(100vh - 140px);
          width: 100%;
          max-width: 1050px;
        }
      `}</style>

      {/* FLOATING ACTION HEADER (HIDDEN WHEN PRINTING) */}
      <header className="no-print bg-white border-b border-rose-100 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50 shadow-sm text-slate-800">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-blue-600 hover:text-blue-800 transition flex items-center gap-1.5 text-sm font-semibold">
            <ArrowLeft size={16} />
            <span>{t.back}</span>
          </Link>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-2">
            <Layers className="text-blue-600" size={20} />
            <h1 className="font-extrabold tracking-tight text-slate-900 text-base">
              DIDUSA S.R.L. <span className="font-light text-slate-500">· {t.deckTitle}</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-100 p-1 rounded-lg flex items-center gap-1 border border-slate-200">
            <button
              onClick={() => { setViewMode('slide'); setActiveSlide(0); }}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition ${
                viewMode === 'slide' 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.slideshow}
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition ${
                viewMode === 'all' 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.viewAll}
            </button>
          </div>

          <button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition shadow"
          >
            <Printer size={16} />
            {t.print}
          </button>
        </div>
      </header>

      {/* PRESENTATION CONTAINER */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 lg:p-6 overflow-y-auto print:p-0 print:overflow-visible">
        
        {/* INTERACTIVE NAVIGATION IN SLIDESHOW MODE AND SLIDE TITLE */}
        {viewMode === 'slide' && (
          <div className="no-print w-full max-w-[1050px] flex items-center justify-between mb-3 text-slate-600">
            <div className="text-xs font-mono tracking-wider font-bold bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm text-blue-600">
              {t.pageOf(activeSlide + 1, slidesCount)}
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={prevSlide}
                className="p-2 rounded bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 transition shadow-sm"
                title={t.prev}
              >
                <ArrowLeft size={16} />
              </button>
              <button 
                onClick={nextSlide}
                className="p-2 rounded bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 transition shadow-sm"
                title={t.next}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* DIAPOSITIVAS DISPLAY */}
        <div className={`w-full flex flex-col items-center gap-8 print:gap-0 print:w-auto print:block ${
          viewMode === 'slide' ? 'justify-center flex-1' : ''
        }`}>
          
          {/* SLIDE 1: PORTADA */}
          {(viewMode === 'all' || activeSlide === 0) && (
            <div className="print-slide landscape-slide-frame bg-white border border-slate-200 shadow-2xl rounded-2xl p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden transition-all duration-300">
              {/* Engineering Blueprint pattern watermark */}
              <div className="absolute inset-0 opacity-[0.05] pointer-events-none stroke-blue-700">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-pattern-light" width="25" height="25" patternUnits="userSpaceOnUse">
                      <path d="M 25 0 L 0 0 0 25" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-pattern-light)" />
                </svg>
              </div>

              {/* Cover Background Graphic - High-impact industrial duct system image as requested */}
              <div className="absolute top-0 right-0 w-1/2 h-full hidden md:block">
                <div 
                  className="w-full h-full object-cover rounded-r-2xl"
                  style={{
                    backgroundImage: `linear-gradient(to right, #ffffff 18%, transparent 100%), url('https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=1200&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
              </div>

              {/* Slider Header */}
              <div className="flex justify-between items-start z-10">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 bg-blue-600 rounded-full animate-pulse block" />
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-mono">{t.dossier}</span>
                </div>
                <div className="text-right">
                  <div className="text-base font-black tracking-tight text-blue-900 font-sans">DIDUSA S.R.L.</div>
                  <div className="text-[9px] text-slate-500 font-mono tracking-wider font-semibold uppercase">{t.tagline}</div>
                </div>
              </div>

              {/* Cover Main Content */}
              <div className="my-auto z-10 space-y-5 max-w-2xl">
                <div className="space-y-1">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded">
                    {t.coverKicker}
                  </span>
                  <div className="pt-2 text-gold-600">
                    <p className="text-sm font-bold uppercase font-mono tracking-wider text-slate-500">
                      DISEÑO E INSTALACIONES DE DUCTO DIDUSA S.R.L.
                    </p>
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-none text-slate-950 pt-1">
                    {t.coverA} <br />
                    <span className="bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
                      {t.coverB}
                    </span>
                  </h2>
                </div>
                <div className="h-1.5 w-36 bg-blue-600 rounded" />
                <p className="text-sm lg:text-base text-slate-600 leading-relaxed max-w-xl font-medium">
                  {t.coverText}
                </p>
              </div>

              {/* Slider Footer */}
              <div className="border-t border-slate-100 pt-6 flex justify-between items-end z-10">
                <div className="grid grid-cols-2 gap-x-12 gap-y-1 text-xs">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">{t.locBavaro}</span>
                    <strong className="text-slate-700 font-semibold flex items-center gap-1 mt-0.5">
                      <MapPin size={13} className="text-blue-600" /> {t.puntaCana}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">{t.locJamaica}</span>
                    <strong className="text-slate-700 font-semibold flex items-center gap-1 mt-0.5">
                      <Globe size={13} className="text-teal-600" /> {t.montego}
                    </strong>
                  </div>
                </div>
                <div className="text-xs font-mono text-slate-400 font-semibold">
                  didusasrl.com · {t.pageWord} 1
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 2: PERFIL & MISION, VISION, VALORES */}
          {(viewMode === 'all' || activeSlide === 1) && (
            <div className="print-slide landscape-slide-frame bg-white border border-slate-200 shadow-2xl rounded-2xl p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden transition-all duration-300 text-slate-800">
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-extrabold tracking-tight text-slate-950 text-base">DIDUSA S.R.L.</h3>
                    <p className="text-[10px] text-blue-600 uppercase tracking-widest font-bold">{t.profileTag}</p>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-400 font-mono">
                  {t.companyProfile} · {t.pageWord} 2
                </div>
              </div>

              {/* Grid Content with Unsplash Image showing duct engineers installation */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-auto py-2 items-center">
                
                {/* Text Block left (7 Cols) */}
                <div className="md:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">{t.whoWeAre}</span>
                    <h4 className="text-lg font-bold text-slate-900 leading-tight">DISEÑO E INSTALACIONES DE DUCTO DIDUSA S.R.L.</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {t.aboutText}
                    </p>
                  </div>

                  {/* Highlights regarding Caribbean expansion (Jamaica) */}
                  <div className="bg-sky-50 border border-sky-100 p-3 rounded-lg flex items-start gap-2.5">
                    <Globe size={18} className="text-blue-700 mt-0.5 flex-shrink-0" />
                    <div>
                      <h5 className="text-[11px] font-extrabold text-blue-900 uppercase">{t.fpTitle}</h5>
                      <p className="text-[10px] text-slate-700 leading-normal mt-0.5">
                        {t.fpBefore}<strong>{t.fpStrong}</strong>{t.fpAfter}
                      </p>
                    </div>
                  </div>

                  {/* Mission / Vision Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2 text-blue-600 mb-1">
                        <Target size={15} />
                        <h5 className="font-bold text-xs text-slate-950">{t.mission}</h5>
                      </div>
                      <p className="text-[10px] text-slate-600 leading-normal">
                        {t.missionText}
                      </p>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2 text-blue-600 mb-1">
                        <Eye size={15} />
                        <h5 className="font-bold text-xs text-slate-950">{t.vision}</h5>
                      </div>
                      <p className="text-[10px] text-slate-600 leading-normal">
                        {t.visionText}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right side - curated Image of HVAC / big ducts */}
                <div className="md:col-span-5 h-full min-h-[180px] md:min-h-[260px] relative rounded-xl overflow-hidden shadow-md border border-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
                    alt={t.img1Alt}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply" />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm p-3 rounded-lg border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1">
                      <UserCheck size={12} className="text-blue-600" /> {t.strategic}
                    </p>
                    <p className="text-[9px] text-slate-500 font-medium leading-tight">{t.strategicText}</p>
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs text-slate-400 font-mono font-semibold">
                <div>{t.foot2a}</div>
                <div>{t.foot2b}</div>
              </div>
            </div>
          )}

          {/* SLIDE 3: PORTAFOLIO PARTE 1 (DUCTOS, HVAC GENERAL, TRANE) */}
          {(viewMode === 'all' || activeSlide === 2) && (
            <div className="print-slide landscape-slide-frame bg-white border border-slate-200 shadow-2xl rounded-2xl p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden transition-all duration-300 text-slate-800">
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Wind size={20} />
                  </div>
                  <div>
                    <h3 className="font-extrabold tracking-tight text-slate-950 text-base">{t.s3Title}</h3>
                    <p className="text-[10px] text-blue-600 uppercase tracking-widest font-bold font-mono">{t.part1}</p>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-400 font-mono">
                  {t.companyProfile} · {t.pageWord} 3
                </div>
              </div>

              {/* Service block with an elegant 3-column service grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-auto py-2">
                
                {/* Sector 1: Ductos */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 shadow-sm flex flex-col justify-between h-full hover:border-blue-300 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold bg-slate-200/50 px-2 py-0.5 rounded">{t.areaWord} 01</span>
                      <Wind size={16} className="text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 uppercase">{t.cards3[0].title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{t.cards3[0].sub}</p>
                    </div>

                    {/* Curated image matching galvanized ducts */}
                    <div className="h-20 w-full rounded overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=400&q=80" 
                        className="w-full h-full object-cover"
                        alt={t.cards3[0].alt}
                      />
                    </div>

                    <ul className="space-y-1 text-[10px] text-slate-600 font-medium">
                      {t.cards3[0].items.map((item, index) => (
                        <li key={index} className="flex items-center gap-1">
                          <CheckCircle2 size={10} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sector 2: HVAC Climatización */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 shadow-sm flex flex-col justify-between h-full hover:border-blue-300 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold bg-slate-200/50 px-2 py-0.5 rounded">{t.areaWord} 02</span>
                      <Activity size={16} className="text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 uppercase">{t.cards3[1].title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{t.cards3[1].sub}</p>
                    </div>

                    {/* Curated image matching physical HVAC compressors & technicians */}
                    <div className="h-20 w-full rounded overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80" 
                        className="w-full h-full object-cover"
                        alt={t.cards3[1].alt}
                      />
                    </div>

                    <ul className="space-y-1 text-[10px] text-slate-600 font-medium">
                      {t.cards3[1].items.map((item, index) => (
                        <li key={index} className="flex items-center gap-1">
                          <CheckCircle2 size={10} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sector 3: Trane */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 shadow-sm flex flex-col justify-between h-full hover:border-blue-300 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold bg-slate-200/50 px-2 py-0.5 rounded">{t.areaWord} 03</span>
                      <ShieldCheck size={16} className="text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 uppercase">{t.cards3[2].title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{t.cards3[2].sub}</p>
                    </div>

                    {/* Unsplash image representing professional chiller/compressor machinery */}
                    <div className="h-20 w-full rounded overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80" 
                        className="w-full h-full object-cover"
                        alt={t.cards3[2].alt}
                      />
                    </div>

                    <ul className="space-y-1 text-[10px] text-slate-600 font-medium">
                      {t.cards3[2].items.map((item, index) => (
                        <li key={index} className="flex items-center gap-1">
                          <CheckCircle2 size={10} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs text-slate-400 font-mono font-semibold">
                <div>{t.foot3a}</div>
                <div>{t.foot3b}</div>
              </div>
            </div>
          )}

          {/* SLIDE 4: PORTAFOLIO PARTE 2 (FONTANERIA, PLANOS ELECTROMECANICOS, MANTENIMIENTO) */}
          {(viewMode === 'all' || activeSlide === 3) && (
            <div className="print-slide landscape-slide-frame bg-white border border-slate-200 shadow-2xl rounded-2xl p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden transition-all duration-300 text-slate-800">
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Compass size={20} />
                  </div>
                  <div>
                    <h3 className="font-extrabold tracking-tight text-slate-950 text-base">{t.s4Title}</h3>
                    <p className="text-[10px] text-blue-600 uppercase tracking-widest font-bold font-mono">{t.part2}</p>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-400 font-mono">
                  {t.companyProfile} · {t.pageWord} 4
                </div>
              </div>

              {/* Services Grid (3 Columns) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-auto py-2">
                
                {/* Sector 4: Fontanería */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 shadow-sm flex flex-col justify-between h-full hover:border-blue-300 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold bg-slate-200/50 px-2 py-0.5 rounded">{t.areaWord} 04</span>
                      <Droplet size={16} className="text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 uppercase">{t.cards4[0].title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{t.cards4[0].sub}</p>
                    </div>

                    {/* Image showing pipe networks or sanitaries */}
                    <div className="h-20 w-full rounded overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80" 
                        className="w-full h-full object-cover"
                        alt={t.cards4[0].alt}
                      />
                    </div>

                    <ul className="space-y-1 text-[10px] text-slate-600 font-medium">
                      {t.cards4[0].items.map((item, index) => (
                        <li key={index} className="flex items-center gap-1">
                          <CheckCircle2 size={10} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sector 5: Planos */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 shadow-sm flex flex-col justify-between h-full hover:border-blue-300 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold bg-slate-200/50 px-2 py-0.5 rounded">{t.areaWord} 05</span>
                      <FileText size={16} className="text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 uppercase">{t.cards4[1].title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{t.cards4[1].sub}</p>
                    </div>

                    {/* Image representing blueprint/schematics drafting */}
                    <div className="h-20 w-full rounded overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=400&q=80" 
                        className="w-full h-full object-cover"
                        alt={t.cards4[1].alt}
                      />
                    </div>

                    <ul className="space-y-1 text-[10px] text-slate-600 font-medium">
                      {t.cards4[1].items.map((item, index) => (
                        <li key={index} className="flex items-center gap-1">
                          <CheckCircle2 size={10} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sector 6: Mantenimiento */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 shadow-sm flex flex-col justify-between h-full hover:border-blue-300 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold bg-slate-200/50 px-2 py-0.5 rounded">{t.areaWord} 06</span>
                      <Wrench size={16} className="text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 uppercase">{t.cards4[2].title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-medium">{t.cards4[2].sub}</p>
                    </div>

                    {/* Image showing mechanical maintenance check */}
                    <div className="h-20 w-full rounded overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80" 
                        className="w-full h-full object-cover"
                        alt={t.cards4[2].alt}
                      />
                    </div>

                    <ul className="space-y-1 text-[10px] text-slate-600 font-medium">
                      {t.cards4[2].items.map((item, index) => (
                        <li key={index} className="flex items-center gap-1">
                          <CheckCircle2 size={10} className="text-blue-600 flex-shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs text-slate-400 font-mono font-semibold">
                <div>{t.foot4a}</div>
                <div>{t.foot4b}</div>
              </div>
            </div>
          )}

          {/* SLIDE 5: CLIENTES, SECTORES & CONCLUSION */}
          {(viewMode === 'all' || activeSlide === 4) && (
            <div className="print-slide landscape-slide-frame bg-white border border-slate-200 shadow-2xl rounded-2xl p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden transition-all duration-300 text-slate-800">
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Globe size={20} />
                  </div>
                  <div>
                    <h3 className="font-extrabold tracking-tight text-slate-950 text-base">{t.s5Title}</h3>
                    <p className="text-[10px] text-blue-600 uppercase tracking-widest font-bold font-mono">{t.s5Tag}</p>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-400 font-mono">
                  {t.companyProfile} · {t.pageWord} 5
                </div>
              </div>

              {/* Grid Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-auto py-2 items-center">
                
                {/* Clientes y Sectores de Hospitalidad */}
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">{t.keySectors}</span>
                    <h4 className="text-lg font-bold text-slate-900 mt-0.5">{t.keyH}</h4>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {t.sectors.map((sector, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-700 font-semibold shadow-xs">
                        <span className="h-2 w-2 rounded-full bg-blue-600 flex-shrink-0" />
                        <span className="truncate">{sector}</span>
                      </div>
                    ))}
                  </div>

                  {/* Highlights of Jamaica complex */}
                  <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                    <p className="text-xs text-emerald-950 font-bold flex items-center gap-1">
                      🇯🇲 {t.hlTitle}
                    </p>
                    <p className="text-[11px] text-emerald-800 leading-normal mt-0.5 font-medium">
                      {t.hlBefore}<strong>{t.hlStrong}</strong>{t.hlAfter}
                    </p>
                  </div>
                </div>

                {/* Conclusion & Contact Information */}
                <div className="space-y-4 flex flex-col justify-between">
                  <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-blue-800 font-mono mb-1">{t.guarantee}</h4>
                    <p className="text-xs text-slate-755 leading-relaxed font-semibold">
                      {t.guaranteeText}
                    </p>
                  </div>

                  {/* Direct details formatted for printable sheet */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-2 gap-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="text-slate-400 font-bold uppercase tracking-wider text-[8px]">{t.labOffice}</div>
                      <div className="font-extrabold text-slate-900 flex items-center gap-1">
                        <MapPin size={12} className="text-blue-600 flex-shrink-0" /> Punta Cana, Rep. Dom.
                      </div>
                      <div className="text-[9px] text-slate-500 font-semibold">{t.officeSub}</div>
                    </div>
                    
                    <div className="space-y-0.5">
                      <div className="text-slate-400 font-bold uppercase tracking-wider text-[8px]">{t.labEmail}</div>
                      <div className="font-extrabold text-slate-900 flex items-center gap-0.5 truncate">
                        <Mail size={12} className="text-blue-600 flex-shrink-0" /> info
                      </div>
                      <div className="text-[9px] text-slate-500 font-semibold">info@didusasrl.com</div>
                    </div>

                    <div className="space-y-0.5">
                      <div className="text-slate-400 font-bold uppercase tracking-wider text-[8px]">{t.labPhone}</div>
                      <div className="font-extrabold text-slate-900 flex items-center gap-1">
                        <Phone size={11} className="text-blue-600" /> {MAIN_PHONE}
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <div className="text-slate-400 font-bold uppercase tracking-wider text-[8px]">{t.labWa}</div>
                      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-extrabold text-emerald-600 hover:underline flex items-center gap-1">
                        <span>💬 +1 (829) 208-8107</span>
                      </a>
                    </div>
                  </div>

                </div>

              </div>

              {/* Footer */}
              <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs text-slate-400 font-mono font-semibold">
                <div>{t.foot5a}</div>
                <div>{t.foot5b}</div>
              </div>
            </div>
          )}

        </div>

        {/* BOTTOM NAVIGATION IN SLIDESHOW MODE ENCOURAGING ACTION */}
        {viewMode === 'slide' && (
          <div className="no-print mt-5 flex items-center gap-2">
            {Array.from({ length: slidesCount }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === idx 
                    ? 'w-8 bg-blue-600' 
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
                title={t.goTo(idx + 1)}
              />
            ))}
          </div>
        )}

      </main>
    </div>
  );
};
