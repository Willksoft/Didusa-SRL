import type { Lang } from './config';

/** Título y descripción de cada ruta, por idioma. Los títulos incluyen la búsqueda principal ("aire acondicionado" / "air conditioning"). */
export type RouteKey = 'home' | 'services' | 'projects' | 'about' | 'blog' | 'contact' | 'privacy' | 'terms' | 'presentation';

export const ROUTE_META: Record<Lang, Record<RouteKey, { title: string; description: string }>> = {
  es: {
    home: {
      title: 'Didusa SRL | Aire Acondicionado, Ductos y HVAC en Punta Cana',
      description: 'Instalación de aire acondicionado, diseño e instalación de ductos, climatización HVAC, aislamiento térmico y sheetrock para hoteles, resorts e industria en Punta Cana y toda República Dominicana. Atención 24 horas.',
    },
    services: {
      title: 'Ductos, Aire Acondicionado y Aislamiento en Punta Cana | Didusa SRL',
      description: 'Instalación de aire acondicionado, diseño e instalación de ductos, agua helada, contra incendios, aislamiento térmico de tuberías, sheetrock y ventanas acústicas en República Dominicana.',
    },
    projects: {
      title: 'Proyectos de Climatización y Ductos en Hoteles y Resorts | Didusa SRL',
      description: 'Proyectos de Didusa SRL en hoteles, resorts e industria de República Dominicana y Jamaica: sistemas HVAC, ductos, aislamiento y acabados.',
    },
    about: {
      title: 'Quiénes Somos: Ingeniería de Ductos y Climatización en RD | Didusa SRL',
      description: 'Didusa SRL: más de 10 años en el mercado dominicano diseñando e instalando sistemas de ductos, HVAC y construcción ligera con sedes en Punta Cana y Jamaica.',
    },
    blog: {
      title: 'Blog de Climatización, Ductos y Construcción | Didusa SRL',
      description: 'Artículos técnicos sobre aislamiento térmico, diseño de ductos, ventilación y acabados de construcción por el equipo de Didusa SRL.',
    },
    contact: {
      title: 'Contacto y Cotizaciones en Punta Cana y Jamaica | Didusa SRL',
      description: 'Pida su cotización a Didusa SRL: WhatsApp +1 (829) 208-8107, oficina en Punta Cana y sucursal en Montego Bay, Jamaica. Atención 24 horas.',
    },
    privacy: {
      title: 'Política de privacidad | Didusa SRL',
      description: 'Qué datos personales recoge Didusa SRL en su sitio web, para qué los usa y cómo consultarlos, corregirlos o pedir que se eliminen.',
    },
    terms: {
      title: 'Términos de uso | Didusa SRL',
      description: 'Condiciones de uso del sitio web de Didusa SRL: alcance de la información, cotizaciones, propiedad del contenido y ley aplicable.',
    },
    presentation: {
      title: 'Presentación corporativa | Didusa SRL',
      description: 'Dossier corporativo de Didusa SRL: servicios, proyectos y capacidades en ductos, HVAC y construcción ligera.',
    },
  },
  en: {
    home: {
      title: 'Didusa SRL | Air Conditioning, Ductwork & HVAC in Punta Cana',
      description: 'Air conditioning installation, duct design and installation, HVAC, thermal insulation and drywall for hotels, resorts and industry in Punta Cana and across the Dominican Republic. 24/7 support.',
    },
    services: {
      title: 'Ductwork, Air Conditioning & Insulation in Punta Cana | Didusa SRL',
      description: 'Air conditioning installation, duct design and installation, chilled water, fire protection, pipe thermal insulation, drywall and acoustic windows in the Dominican Republic.',
    },
    projects: {
      title: 'HVAC and Ductwork Projects for Hotels and Resorts | Didusa SRL',
      description: 'Didusa SRL projects in hotels, resorts and industry across the Dominican Republic and Jamaica: HVAC systems, ductwork, insulation and finishes.',
    },
    about: {
      title: 'About Us: Ductwork and HVAC Engineering in the Dominican Republic | Didusa SRL',
      description: 'Didusa SRL: over 10 years in the Dominican market designing and installing ductwork, HVAC and light construction systems, with offices in Punta Cana and Jamaica.',
    },
    blog: {
      title: 'HVAC, Ductwork and Construction Blog | Didusa SRL',
      description: 'Technical articles on thermal insulation, duct design, ventilation and construction finishes from the Didusa SRL team.',
    },
    contact: {
      title: 'Contact and Quotes in Punta Cana and Jamaica | Didusa SRL',
      description: 'Request a quote from Didusa SRL: WhatsApp +1 (829) 208-8107, office in Punta Cana and branch in Montego Bay, Jamaica. Support 24/7.',
    },
    privacy: {
      title: 'Privacy Policy | Didusa SRL',
      description: 'What personal data Didusa SRL collects on its website, what it is used for, and how to see it, correct it or have it deleted.',
    },
    terms: {
      title: 'Terms of Use | Didusa SRL',
      description: 'Conditions for using the Didusa SRL website: scope of the information, quotes, ownership of content and governing law.',
    },
    presentation: {
      title: 'Corporate Presentation | Didusa SRL',
      description: 'Didusa SRL corporate dossier: services, projects and capabilities in ductwork, HVAC and light construction.',
    },
  },
};

/** Textos del sitio que no pertenecen a una ruta concreta (SEO, datos estructurados, 404, enlaces). */
export const SITE_COPY: Record<Lang, {
  defaultTitle: string; defaultDescription: string; titleTemplate: string;
  breadcrumbHome: string; notFoundTitle: string;
  orgDescription: string; areaDR: string; areaJM: string; knowsAbout: string[]; catalogName: string;
  streetJM: string; blogSuffix: string; projectsSuffix: string;
}> = {
  es: {
    defaultTitle: 'Didusa SRL | Aire Acondicionado y Ductos HVAC en República Dominicana',
    defaultDescription: 'Didusa SRL diseña e instala aire acondicionado, ductos, climatización HVAC, aislamiento térmico y sheetrock en Punta Cana y toda República Dominicana. Cotice por WhatsApp: +1 (829) 208-8107.',
    titleTemplate: '%s | Didusa SRL',
    breadcrumbHome: 'Inicio',
    notFoundTitle: 'Página no encontrada',
    orgDescription: 'Empresa dominicana de diseño e instalación de ductos, climatización (HVAC), aislamiento térmico, sheetrock y fontanería para hoteles, resorts, industria y comercio en República Dominicana y Jamaica.',
    areaDR: 'República Dominicana', areaJM: 'Jamaica',
    knowsAbout: ['Ductos de aire acondicionado', 'Climatización HVAC', 'Aislamiento térmico', 'Sheetrock y plafones', 'Ventanas acústicas'],
    catalogName: 'Servicios de Didusa SRL',
    streetJM: 'Half Moon Shopping Village, Unidad 9 y 10, Rose Hall',
    blogSuffix: 'Blog de Didusa SRL', projectsSuffix: 'Proyectos de Didusa SRL',
  },
  en: {
    defaultTitle: 'Didusa SRL | Air Conditioning & HVAC Ductwork in the Dominican Republic',
    defaultDescription: 'Didusa SRL designs and installs air conditioning, ductwork, HVAC, thermal insulation and drywall in Punta Cana and across the Dominican Republic. Get a quote on WhatsApp: +1 (829) 208-8107.',
    titleTemplate: '%s | Didusa SRL',
    breadcrumbHome: 'Home',
    notFoundTitle: 'Page not found',
    orgDescription: 'Dominican company for duct design and installation, HVAC, thermal insulation, drywall and plumbing for hotels, resorts, industry and commerce in the Dominican Republic and Jamaica.',
    areaDR: 'Dominican Republic', areaJM: 'Jamaica',
    knowsAbout: ['Air conditioning ductwork', 'HVAC systems', 'Thermal insulation', 'Drywall and suspended ceilings', 'Acoustic windows'],
    catalogName: 'Didusa SRL services',
    streetJM: 'Half Moon Shopping Village, Unit 9 & 10, Rose Hall',
    blogSuffix: 'Didusa SRL Blog', projectsSuffix: 'Didusa SRL Projects',
  },
};

/** Nombres de página para las migas de pan. */
export const CRUMBS: Record<Lang, Record<'services' | 'projects' | 'about' | 'blog' | 'contact' | 'privacy' | 'terms', string>> = {
  es: { services: 'Servicios', projects: 'Proyectos', about: 'Nosotros', blog: 'Blog', contact: 'Contacto', privacy: 'Política de privacidad', terms: 'Términos de uso' },
  en: { services: 'Services', projects: 'Projects', about: 'About us', blog: 'Blog', contact: 'Contact', privacy: 'Privacy policy', terms: 'Terms of use' },
};
