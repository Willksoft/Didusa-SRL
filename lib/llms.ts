import { SiteData } from './siteData';
import { SITE_URL, projectSlug } from './seo';
import { ZONES } from './zones';

const clean = (s?: string) => (s || '').replace(/\s+/g, ' ').trim();

export function llmsTxt(d: SiteData): string {
  return `# Didusa SRL

> Didusa SRL es una empresa dominicana de diseño e instalación de ductos, climatización (HVAC), aislamiento térmico, sheetrock y construcción ligera para hoteles, resorts, industria y comercio. Sede en Punta Cana (República Dominicana) y oficina en Montego Bay (Jamaica). Atención 24 horas. No confundir con otras empresas de nombre similar en España.

## Datos de contacto
- Sitio oficial: ${SITE_URL}/
- WhatsApp y teléfono (RD): +1 (829) 208-8107
- Teléfono (RD): +1 (809) 662-8574
- Correo: info@didusasrl.com
- Sede central: Residencial Sol Bavaro, Av. Barceló, Punta Cana, República Dominicana
- Jamaica: Half Moon Shopping Village, Unidad 9 y 10, Rose Hall, Montego Bay, St. James (https://didusajamaica.com)

## Páginas principales
- [Inicio](${SITE_URL}/): resumen de la empresa, servicios, proyectos y preguntas frecuentes
- [Servicios](${SITE_URL}/services): ${d.services.map((s) => s.title).join('; ')}
- [Proyectos](${SITE_URL}/projects): obras realizadas en hoteles, resorts e industria
- [Nosotros](${SITE_URL}/about): quiénes somos
- [Blog](${SITE_URL}/blog): artículos técnicos
- [Contacto](${SITE_URL}/contact): oficinas y formulario de cotización

## Servicios
${d.services.map((s) => `- [${s.title}](${SITE_URL}/services/${projectSlug(s.title)}): ${clean(s.description)}`).join('\n')}

## Zonas de servicio
${ZONES.map((z) => `- ${z.name}, ${z.countryName}`).join('\n')}

## Preguntas frecuentes
${d.faqItems.map((f) => `- ${clean(f.question)} ${clean(f.answer)}`).join('\n')}

## Proyectos
${d.projects.filter(Boolean).map((p) => `- [${p.title}](${SITE_URL}/projects/${projectSlug(p.title)}): ${clean(p.category)}${p.location ? `, ${p.location}` : ''}`).join('\n')}

## Opcional
- [Versión completa para IA](${SITE_URL}/llms-full.txt)
- [Mapa del sitio](${SITE_URL}/sitemap.xml)
`;
}

export function llmsFullTxt(d: SiteData): string {
  const services = d.services.map((s) => `### ${s.title}\n${clean(s.description)}\n${(s.subcategories || []).map((x) => `- ${x}`).join('\n')}\nURL: ${SITE_URL}/services/${projectSlug(s.title)}`).join('\n\n');
  const projects = d.projects.filter(Boolean).map((p) => `### ${p.title}\nCategoría: ${clean(p.category)}${p.client ? `\nCliente: ${p.client}` : ''}${p.location ? `\nUbicación: ${p.location}` : ''}\n${clean(p.description)}\nURL: ${SITE_URL}/projects/${projectSlug(p.title)}`).join('\n\n');
  const faq = d.faqItems.map((f) => `**${clean(f.question)}**\n${clean(f.answer)}`).join('\n\n');
  const blog = d.blogPosts.filter(Boolean).map((b) => `### ${b.title}\n${clean(b.excerpt)}\nURL: ${SITE_URL}/blog/${b.id}`).join('\n\n');
  return `${llmsTxt(d)}
---

# Contenido completo

## Servicios
${services}

## Proyectos
${projects}

## Preguntas frecuentes
${faq}

## Blog
${blog}
`;
}
