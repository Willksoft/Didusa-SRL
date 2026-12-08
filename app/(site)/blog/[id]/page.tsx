import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogPostPage } from '../../../../components/Pages';
import { JsonLd } from '../../../../components/JsonLd';
import { getSiteData } from '../../../../lib/server';
import { pageMeta, breadcrumbJsonLd, SITE_URL, isoDate } from '../../../../lib/seo';

type Props = { params: { id: string } };

const find = async (id: string) => {
  const { blogPosts } = await getSiteData();
  return blogPosts.find((b) => b && String(b.id) === id);
};

export async function generateStaticParams() {
  const { blogPosts } = await getSiteData();
  return blogPosts.filter((b) => b && b.id != null).map((b) => ({ id: String(b.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params.id);
  if (!post) return { title: 'Artículo no encontrado', robots: { index: false } };
  return pageMeta({ title: `${post.title} | Blog de Didusa SRL`, description: post.excerpt, path: `/blog/${post.id}`, image: post.image, type: 'article' });
}

export default async function Page({ params }: Props) {
  const post = await find(params.id);
  if (!post) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.id}` }])} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt,
        image: post.image, datePublished: isoDate(post.date), inLanguage: 'es-DO', articleSection: post.category,
        mainEntityOfPage: `${SITE_URL}/blog/${post.id}`,
        author: { '@type': 'Organization', name: 'Didusa SRL' },
        publisher: { '@type': 'Organization', name: 'Didusa SRL', logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` } },
      }} />
      <BlogPostPage />
    </>
  );
}
