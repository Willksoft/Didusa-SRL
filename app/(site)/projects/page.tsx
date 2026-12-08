import type { Metadata } from 'next';
import { ProjectsPage } from '../../../components/Pages';
import { JsonLd } from '../../../components/JsonLd';
import { getSiteData } from '../../../lib/server';
import { pageMeta, breadcrumbJsonLd } from '../../../lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteData();
  return pageMeta({
    title: 'Proyectos de Climatización y Ductos en Hoteles y Resorts | Didusa SRL',
    description: 'Proyectos de Didusa SRL en hoteles, resorts e industria de República Dominicana y Jamaica: sistemas HVAC, ductos, aislamiento y acabados.',
    path: '/projects',
    image: data.pageHeaders.projects.bgImage,
  });
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Proyectos', path: '/projects' }])} />
      <ProjectsPage />
    </>
  );
}
