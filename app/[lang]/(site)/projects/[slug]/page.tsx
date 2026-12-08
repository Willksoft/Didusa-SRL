import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailPage } from '../../../../../components/Pages';
import { JsonLd } from '../../../../../components/JsonLd';
import { getSiteData, getAltSlugs } from '../../../../../lib/server';
import { isLang, otherLang, Lang } from '../../../../../lib/i18n/config';
import { CRUMBS, SITE_COPY } from '../../../../../lib/i18n/meta';
import { pageMeta, breadcrumbJsonLd, projectSlug } from '../../../../../lib/seo';

type Props = { params: { lang: string; slug: string } };

const find = async (lang: Lang, slug: string) => {
  const { projects } = await getSiteData(lang);
  return projects.find((p) => p && (projectSlug(p.title) === slug || String(p.id) === slug));
};

/** Dirección del mismo proyecto en el otro idioma */
const altPath = async (lang: Lang, slug: string) => {
  const alt = await getAltSlugs();
  const i = alt.projects[lang].indexOf(slug);
  return `/projects/${i >= 0 ? alt.projects[otherLang(lang)][i] : slug}`;
};

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) return [];
  const { projects } = await getSiteData(params.lang);
  return projects.filter(Boolean).map((p) => ({ slug: projectSlug(p.title) }));
}

const DESC: Record<Lang, (category: string, location?: string) => string> = {
  es: (category, location) => `Proyecto de ${category} ejecutado por Didusa SRL${location ? ` en ${location}` : ' en República Dominicana'}.`,
  en: (category, location) => `${category} project carried out by Didusa SRL${location ? ` in ${location}` : ' in the Dominican Republic'}.`,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const p = await find(lang, params.slug);
  if (!p) return { title: SITE_COPY[lang].notFoundTitle, robots: { index: false } };
  const desc = (p.description || DESC[lang](p.category, p.location)).replace(/\s+/g, ' ').slice(0, 158);
  return pageMeta({ lang, title: `${p.title} | ${SITE_COPY[lang].projectsSuffix}`, description: desc, path: `/projects/${projectSlug(p.title)}`, alt: await altPath(lang, params.slug), image: p.image });
}

export default async function Page({ params }: Props) {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const p = await find(lang, params.slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: CRUMBS[lang].projects, path: '/projects' }, { name: p.title, path: `/projects/${projectSlug(p.title)}` }], lang)} />
      <ProjectDetailPage />
    </>
  );
}
