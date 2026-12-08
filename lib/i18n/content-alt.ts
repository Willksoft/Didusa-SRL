import type { BlogBlock, PageHeaderKeys } from '../../types';
import { BLOG_ALT } from './content-alt-blog';

/**
 * Contenido traducido (el idioma que NO es el de la base de contenido) que se aplica por encima usando el `id` de cada elemento.
 * Un elemento nuevo sin traducción aquí se muestra en el idioma base hasta que se añada. Las fotos y demás datos siempre vienen del contenido base.
 */
export interface AltContent {
  services: Record<number, { title: string; description: string; subcategories?: string[] }>;
  projects: Record<number, { title: string; category: string; description?: string; client?: string; location?: string; scope?: string[] }>;
  blogPosts: Record<number, { title: string; category: string; excerpt: string; date: string; body?: BlogBlock[] }>;
  faqItems: Record<number, { question: string; answer: string }>;
  testimonials: Record<number, { name?: string; role: string; content: string }>;
  /** Por posición (1, 2, 3...) si la diapositiva no tiene id */
  heroSlides: Record<number, { badge?: string; title: string; subtitle: string; buttonText?: string }>;
  heroFeatures: Record<number, { title: string; description: string }>;
  pageHeaders: Record<PageHeaderKeys, { title: string; subtitle: string }>;
}

export const ALT: AltContent = {
  services: {
    1: {
      title: 'Duct Design & Installation',
      description: 'Design and installation of duct systems for air conditioning, ventilation, chilled water, hot water, fire protection and electrical lines.',
      subcategories: [
        'Air Conditioning Ductwork',
        'Ventilation Systems',
        'Chilled & Hot Water',
        'Fire Protection Systems',
        'Electrical Ducts',
      ],
    },
    2: {
      title: 'HVAC & Thermal Insulation',
      description: 'Air conditioning maintenance and system balancing. Thermal insulation of pipes and boilers with aluminum and PVC jacketing.',
      subcategories: [
        'Air Conditioning Maintenance',
        'Thermal Insulation of Pipes',
        'Boiler Insulation',
        'Aluminum/PVC Jacketing',
        'System Balancing',
      ],
    },
    3: {
      title: 'Finishes & Light Construction',
      description: 'Sheetrock drywall and suspended ceiling finishing. Design and installation of acoustic windows and noise control systems for industrial plants.',
      subcategories: [
        'Sheetrock Drywall Finishing',
        'Commercial Suspended Ceilings',
        'Acoustic Windows',
        'Noise Control Systems',
        'Technical Finishes',
      ],
    },
    4: {
      title: 'Professional Plumbing',
      description: 'General plumbing and water systems for residential, industrial and commercial projects.',
      subcategories: [
        'General Plumbing',
        'Hydraulic Systems',
        'Industrial Projects',
        'Commercial Installations',
        'Pipe Network Maintenance',
      ],
    },
  },
  projects: {
    1: {
      title: 'HVAC System, Bahía Príncipe Hotel',
      category: 'Hotel Air Conditioning',
    },
    6: {
      title: 'Regional General Hospital',
      category: 'Fire Protection Systems',
    },
    7: {
      title: 'Lopesan Project',
      category: 'HVAC & Construction',
      location: 'Dominican Republic',
      description:
        'Complete design and installation of air conditioning (HVAC) systems, advanced ductwork and light construction finishes for the Lopesan Project facilities, built to the highest technical standards with world-class engineering support.',
      scope: [
        'Design and layout of high-flow HVAC ductwork',
        'Air conditioning and fresh air supply systems',
        'Suspended ceiling finishes and protective jacketing',
        'Acoustic vibration control on air handling units',
      ],
    },
    8: {
      title: 'Secrets & Breathless Jamaica Project',
      category: 'HVAC & Construction',
      location: 'Jamaica',
      description:
        'Complete design and installation of air conditioning (HVAC) systems, duct networks and light construction finishes for the luxury facilities of the Secrets & Breathless Project in Jamaica.',
      scope: [
        'Design and layout of HVAC ductwork to international standards',
        'Air conditioning and air distribution systems with smart controls',
        'Mechanical suspended ceiling finishes and acoustic jacketing',
        'Ventilation of common areas and guest rooms in the luxury resort complex',
      ],
    },
  },
  blogPosts: BLOG_ALT,
  faqItems: {
    1: {
      question: 'What types of projects do you handle?',
      answer: 'We handle residential, commercial and industrial projects, specializing in hotels and large infrastructure.',
    },
    2: {
      question: 'Do you offer emergency services?',
      answer: 'Yes, we provide a 24-hour service to respond to any critical issue with your systems.',
    },
    3: {
      question: 'Do you design systems from scratch?',
      answer: 'Absolutely. We offer complete design and installation of duct, air conditioning and plumbing systems.',
    },
    4: {
      question: 'What quality standards do you follow?',
      answer: 'We follow international quality and safety standards, ensuring durability and code compliance in every installation.',
    },
    5: {
      question: 'Where are you located?',
      answer: 'We operate in the Dominican Republic, and we can serve projects in tourist and industrial areas across the country.',
    },
  },
  testimonials: {
    1: {
      name: 'Carlos R., Eng.',
      role: 'Hotel Project Manager',
      content: 'The ductwork installation at our resort was flawless. Didusa showed professionalism and met every deadline.',
    },
    2: {
      role: 'Residential Property Manager',
      content: 'Their HVAC team solved insulation problems we had been living with for years. Energy efficiency improved noticeably.',
    },
    3: {
      role: 'Industrial Plant Director',
      content: 'The acoustic windows and noise control systems transformed our working environment. Highly recommended.',
    },
  },
  heroSlides: {
    1: {
      badge: 'Pure Comfort',
      title: 'Making every season feel perfect',
      subtitle: 'HVAC solutions for total comfort and reliability.',
      buttonText: 'Schedule a Repair',
    },
    2: {
      badge: 'Certified Quality',
      title: 'Experts in Air Conditioning, HVAC and Industrial Ductwork',
      subtitle: 'Precision engineering for large-scale projects.',
      buttonText: 'Request a quote',
    },
    3: {
      badge: 'Light Construction',
      title: 'Finishes and light construction',
      subtitle: 'Sheetrock drywall, suspended ceilings and acoustic windows for commercial and industrial projects.',
      buttonText: 'Request a quote',
    },
  },
  heroFeatures: {
    1: { title: 'Expert Technicians', description: 'Count on us for reliable solutions and exceptional service.' },
    2: { title: 'Flexible Scheduling', description: 'We adapt to your schedule to cause as little disruption as possible.' },
    3: { title: 'Transparent Pricing', description: 'No hidden surprises: clear, honest quotes.' },
  },
  pageHeaders: {
    about: { title: 'About Us', subtitle: 'Over a decade building trust and technical excellence in the Dominican Republic.' },
    services: { title: 'Our Services', subtitle: 'Comprehensive engineering, HVAC and construction solutions for demanding projects.' },
    projects: { title: 'Our Projects', subtitle: 'A gallery of recent work in the industrial, hospitality and commercial sectors.' },
    blog: { title: 'News & Articles', subtitle: 'Stay informed on the latest trends in HVAC and construction.' },
    contact: { title: 'Contact', subtitle: 'We are ready to handle your requirements 24 hours a day.' },
  },
};
