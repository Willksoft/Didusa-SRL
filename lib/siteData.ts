import { conArticulos } from './blogContent';
import type { SupabaseClient } from '@supabase/supabase-js';
import { SERVICES, PROJECTS, BLOG_POSTS, TESTIMONIALS, FAQ_ITEMS, CLIENT_BRANDS, DEFAULT_PAGE_HEADERS } from '../constants';
import type { ServiceItem, Project, BlogPost, Testimonial, FAQItem, Feature, PageHeaderData, PageHeaderKeys, Brand } from '../types';

export interface SiteData {
  services: ServiceItem[];
  projects: Project[];
  blogPosts: BlogPost[];
  testimonials: Testimonial[];
  faqItems: FAQItem[];
  clientBrands: Brand[];
  heroSlides: any[];
  heroFeatures: Feature[];
  pageHeaders: Record<PageHeaderKeys, PageHeaderData>;
  maintenanceMode: boolean;
}

const defaultHeroSlides = [
    {
      badge: "Puro Confort",
      title: "Haciendo que cada temporada se sienta perfecta",
      subtitle: "Soluciones de climatización para confort y fiabilidad total.",
      buttonText: "Agendar Reparación",
      bg: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1200&auto=format&fit=crop"
    },
    {
      badge: "Ductos",
      title: "Diseño e instalación de ductos",
      subtitle: "Conductos para aire acondicionado, ventilación, agua helada, agua caliente, contra incendios y electricidad.",
      buttonText: "Pedir cotización",
      bg: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop"
    },
    {
      badge: "Construcción ligera",
      title: "Acabados y construcción ligera",
      subtitle: "Sheetrock, plafones y ventanas acústicas para proyectos comerciales e industriales.",
      buttonText: "Pedir cotización",
      bg: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop"
    }
];

const defaultHeroFeatures: Feature[] = [
    {
        title: "Técnicos Expertos",
        description: "Confíe en nosotros para soluciones fiables y servicio excepcional.",
        icon: "Settings"
    }
];


export const DEFAULT_SITE_DATA: SiteData = {
  services: SERVICES,
  projects: PROJECTS,
  blogPosts: conArticulos(BLOG_POSTS),
  testimonials: TESTIMONIALS,
  faqItems: FAQ_ITEMS,
  clientBrands: CLIENT_BRANDS,
  heroSlides: defaultHeroSlides,
  heroFeatures: defaultHeroFeatures,
  pageHeaders: DEFAULT_PAGE_HEADERS,
  maintenanceMode: false,
};

const LOPESAN_IMG = 'https://res.cloudinary.com/dap38hi9l/image/upload/v1779988205/lopesan-costa-bavaro_mmqs6l.jpg';
const BREATHLESS_IMG = 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=800&auto=format&fit=crop';

/** Los proyectos Lopesan y Secrets & Breathless siempre se muestran con sus datos oficiales (solo en memoria, sin escribir en la base). */
function normalizeProjects(rows: any[]): Project[] {
  const list = [...rows];

  const lopesanIdx = list.findIndex((p) => /lopesan|lopesas/i.test(p.title) || p.id === 7);
  if (lopesanIdx === -1) {
    const seed = PROJECTS.find((p: any) => p.id === 7);
    if (seed) list.push(seed);
  } else {
    const p = list[lopesanIdx];
    list[lopesanIdx] = {
      ...p,
      title: 'Proyecto Lopesan',
      client: 'Lopesan SRL',
      description: p.description
        ? p.description.replace(/Lopesas/g, 'Lopesan')
        : 'Diseño e instalación integral de sistemas de climatización (HVAC), soluciones avanzadas de ductos y acabados de construcción ligera para las instalaciones del Proyecto Lopesan.',
      cloudinaryCloudName: p.cloudinaryCloudName || 'dap38hi9l',
      cloudinaryTag: 'lopesan',
      image: LOPESAN_IMG,
    };
  }

  const breathlessIdx = list.findIndex((p) => /breathless|secrets/i.test(p.title) || p.id === 8);
  if (breathlessIdx === -1) {
    const seed = PROJECTS.find((p: any) => p.id === 8);
    if (seed) list.push(seed);
  } else {
    list[breathlessIdx] = {
      ...list[breathlessIdx],
      title: 'Proyecto Secrets & Breathless Jamaica',
      client: 'Secrets & Breathless Resorts',
      location: 'Jamaica',
      category: 'Climatización y Construcción',
      cloudinaryCloudName: 'dap38hi9l',
      cloudinaryTag: 'BREATHLESS',
      image: BREATHLESS_IMG,
    };
  }
  return list;
}

/** Lee todo el contenido del sitio. Si una tabla está vacía o falla, se usa el contenido por defecto. */
export async function loadSiteData(db: SupabaseClient): Promise<SiteData> {
  const data: SiteData = { ...DEFAULT_SITE_DATA };
  const rows = async (table: string, order = true) => {
    try {
      const q = db.from(table).select('*');
      const { data: r } = await (order ? q.order('id') : q);
      return r && r.length > 0 ? r : null;
    } catch {
      return null;
    }
  };

  const [s, p, b, t, f, br, h, hf, ph] = await Promise.all([
    rows('services'), rows('projects'), rows('blog_posts'), rows('testimonials'), rows('faq_items'),
    rows('client_brands'), rows('hero_slides'), rows('hero_features'), rows('page_headers', false),
  ]);

  if (s) data.services = s as any;
  data.projects = p ? normalizeProjects(p) : PROJECTS;
  if (b) data.blogPosts = conArticulos(b as any);
  if (t) data.testimonials = t as any;
  if (f) data.faqItems = f as any;
  if (br) data.clientBrands = br as any;
  // SEO: el título del segundo banner incluye "aire acondicionado", la búsqueda más común. Solo cambia si el texto es el original.
  if (h) data.heroSlides = h.map((slide: any) => slide?.title === 'Expertos en Climatización y Ductos Industriales'
    ? { ...slide, title: 'Expertos en Aire Acondicionado, Climatización y Ductos Industriales' } : slide);
  if (hf) data.heroFeatures = hf as any;
  if (ph) {
    const mapped = { ...DEFAULT_PAGE_HEADERS };
    ph.forEach((item: any) => {
      if (item.key && mapped[item.key as PageHeaderKeys]) {
        mapped[item.key as PageHeaderKeys] = { title: item.title, subtitle: item.subtitle, bgImage: item.bgImage };
      }
    });
    data.pageHeaders = mapped;
  }

  try {
    const { data: settings } = await db.from('site_settings').select('*').eq('key', 'maintenance_config').single();
    if (settings?.value) data.maintenanceMode = !!settings.value.enabled;
  } catch { /* sin configuración: el sitio queda abierto */ }

  return data;
}
