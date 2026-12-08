import { SiteData } from './siteData';
import { SITE_URL, projectSlug } from './seo';
import { zonesFor } from './zones';
import { Lang, localePath } from './i18n/config';

const clean = (s?: string) => (s || '').replace(/\s+/g, ' ').trim();

/** Textos fijos de llms.txt en cada idioma. */
const T: Record<Lang, {
  intro: string; contact: string; site: string; whatsapp: string; phoneDR: string; email: string; hq: string; jm: string;
  main: string; home: string; homeText: string; services: string; projects: string; projectsText: string; about: string; aboutText: string;
  blog: string; blogText: string; contactPage: string; contactText: string; zones: string; faq: string; optional: string; full: string; sitemap: string;
  fullTitle: string; category: string; client: string; location: string; url: string;
}> = {
  es: {
    intro: 'Didusa SRL es una empresa dominicana de diseño e instalación de ductos, climatización (HVAC), aislamiento térmico, sheetrock y construcción ligera para hoteles, resorts, industria y comercio. Sede en Punta Cana (República Dominicana) y oficina en Montego Bay (Jamaica). Atención 24 horas. No confundir con otras empresas de nombre similar en España.',
    contact: 'Datos de contacto', site: 'Sitio oficial', whatsapp: 'WhatsApp y teléfono (RD)', phoneDR: 'Teléfono (RD)', email: 'Correo',
    hq: 'Sede central: Residencial Sol Bavaro, Av. Barceló, Punta Cana, República Dominicana',
    jm: 'Jamaica: Half Moon Shopping Village, Unidad 9 y 10, Rose Hall, Montego Bay, St. James',
    main: 'Páginas principales', home: 'Inicio', homeText: 'resumen de la empresa, servicios, proyectos y preguntas frecuentes', services: 'Servicios',
    projects: 'Proyectos', projectsText: 'obras realizadas en hoteles, resorts e industria', about: 'Nosotros', aboutText: 'quiénes somos',
    blog: 'Blog', blogText: 'artículos técnicos', contactPage: 'Contacto', contactText: 'oficinas y formulario de cotización',
    zones: 'Zonas de servicio', faq: 'Preguntas frecuentes', optional: 'Opcional', full: 'Versión completa para IA', sitemap: 'Mapa del sitio',
    fullTitle: 'Contenido completo', category: 'Categoría', client: 'Cliente', location: 'Ubicación', url: 'URL',
  },
  en: {
    intro: 'Didusa SRL is a Dominican company for duct design and installation, HVAC, thermal insulation, drywall and light construction for hotels, resorts, industry and commerce. Headquartered in Punta Cana (Dominican Republic) with an office in Montego Bay (Jamaica). Support 24/7. Not to be confused with similarly named companies in Spain.',
    contact: 'Contact details', site: 'Official website', whatsapp: 'WhatsApp and phone (DR)', phoneDR: 'Phone (DR)', email: 'Email',
    hq: 'Headquarters: Residencial Sol Bavaro, Av. Barceló, Punta Cana, Dominican Republic',
    jm: 'Jamaica: Half Moon Shopping Village, Unit 9 & 10, Rose Hall, Montego Bay, St. James',
    main: 'Main pages', home: 'Home', homeText: 'company overview, services, projects and frequently asked questions', services: 'Services',
    projects: 'Projects', projectsText: 'completed work in hotels, resorts and industry', about: 'About us', aboutText: 'who we are',
    blog: 'Blog', blogText: 'technical articles', contactPage: 'Contact', contactText: 'offices and quote request form',
    zones: 'Service areas', faq: 'Frequently asked questions', optional: 'Optional', full: 'Full version for AI', sitemap: 'Sitemap',
    fullTitle: 'Full content', category: 'Category', client: 'Client', location: 'Location', url: 'URL',
  },
};

export function llmsTxt(d: SiteData, lang: Lang): string {
  const t = T[lang];
  const u = (path: string) => `${SITE_URL}${localePath(lang, path)}`;
  return `# Didusa SRL

> ${t.intro}

## ${t.contact}
- ${t.site}: ${u('/')}
- ${t.whatsapp}: +1 (829) 208-8107
- ${t.phoneDR}: +1 (809) 662-8574
- ${t.email}: info@didusasrl.com
- ${t.hq}
- ${t.jm} (https://didusajamaica.com)

## ${t.main}
- [${t.home}](${u('/')}): ${t.homeText}
- [${t.services}](${u('/services')}): ${d.services.map((s) => s.title).join('; ')}
- [${t.projects}](${u('/projects')}): ${t.projectsText}
- [${t.about}](${u('/about')}): ${t.aboutText}
- [${t.blog}](${u('/blog')}): ${t.blogText}
- [${t.contactPage}](${u('/contact')}): ${t.contactText}

## ${t.services}
${d.services.map((s) => `- [${s.title}](${u(`/services/${projectSlug(s.title)}`)}): ${clean(s.description)}`).join('\n')}

## ${t.zones}
${zonesFor(lang).map((z) => `- ${z.name}, ${z.countryName}`).join('\n')}

## ${t.faq}
${d.faqItems.map((f) => `- ${clean(f.question)} ${clean(f.answer)}`).join('\n')}

## ${t.projects}
${d.projects.filter(Boolean).map((p) => `- [${p.title}](${u(`/projects/${projectSlug(p.title)}`)}): ${clean(p.category)}${p.location ? `, ${p.location}` : ''}`).join('\n')}

## ${t.optional}
- [${t.full}](${SITE_URL}${localePath(lang, '/llms-full.txt')})
- [${t.sitemap}](${SITE_URL}/sitemap.xml)
`;
}

export function llmsFullTxt(d: SiteData, lang: Lang): string {
  const t = T[lang];
  const u = (path: string) => `${SITE_URL}${localePath(lang, path)}`;
  const services = d.services.map((s) => `### ${s.title}\n${clean(s.description)}\n${(s.subcategories || []).map((x) => `- ${x}`).join('\n')}\n${t.url}: ${u(`/services/${projectSlug(s.title)}`)}`).join('\n\n');
  const projects = d.projects.filter(Boolean).map((p) => `### ${p.title}\n${t.category}: ${clean(p.category)}${p.client ? `\n${t.client}: ${p.client}` : ''}${p.location ? `\n${t.location}: ${p.location}` : ''}\n${clean(p.description)}\n${t.url}: ${u(`/projects/${projectSlug(p.title)}`)}`).join('\n\n');
  const faq = d.faqItems.map((f) => `**${clean(f.question)}**\n${clean(f.answer)}`).join('\n\n');
  const blog = d.blogPosts.filter(Boolean).map((b) => `### ${b.title}\n${clean(b.excerpt)}\n${t.url}: ${u(`/blog/${b.id}`)}`).join('\n\n');
  return `${llmsTxt(d, lang)}
---

# ${t.fullTitle}

## ${t.services}
${services}

## ${t.projects}
${projects}

## ${t.faq}
${faq}

## ${t.blog}
${blog}
`;
}
