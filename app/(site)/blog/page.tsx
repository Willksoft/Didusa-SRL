import type { Metadata } from 'next';
import { BlogPage } from '../../../components/Pages';
import { JsonLd } from '../../../components/JsonLd';
import { getSiteData } from '../../../lib/server';
import { pageMeta, breadcrumbJsonLd } from '../../../lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await getSiteData();
  return pageMeta({
    title: 'Blog de Climatización, Ductos y Construcción | Didusa SRL',
    description: 'Artículos técnicos sobre aislamiento térmico, diseño de ductos, ventilación y acabados de construcción por el equipo de Didusa SRL.',
    path: '/blog',
    image: data.pageHeaders.blog.bgImage,
  });
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Blog', path: '/blog' }])} />
      <BlogPage />
    </>
  );
}
