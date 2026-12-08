import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailPage } from '../../../../components/Pages';
import { JsonLd } from '../../../../components/JsonLd';
import { getSiteData } from '../../../../lib/server';
import { pageMeta, breadcrumbJsonLd, projectSlug } from '../../../../lib/seo';

type Props = { params: { slug: string } };

const find = async (slug: string) => {
  const { projects } = await getSiteData();
  return projects.find((p) => p && (projectSlug(p.title) === slug || String(p.id) === slug));
};

export async function generateStaticParams() {
  const { projects } = await getSiteData();
  return projects.filter(Boolean).map((p) => ({ slug: projectSlug(p.title) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params.slug);
  if (!p) return { title: 'Proyecto no encontrado', robots: { index: false } };
  const desc = (p.description || `Proyecto de ${p.category} ejecutado por Didusa SRL${p.location ? ` en ${p.location}` : ' en República Dominicana'}.`).replace(/\s+/g, ' ').slice(0, 158);
  return pageMeta({ title: `${p.title} | Proyectos de Didusa SRL`, description: desc, path: `/projects/${projectSlug(p.title)}`, image: p.image });
}

export default async function Page({ params }: Props) {
  const p = await find(params.slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Proyectos', path: '/projects' }, { name: p.title, path: `/projects/${projectSlug(p.title)}` }])} />
      <ProjectDetailPage />
    </>
  );
}
