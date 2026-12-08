import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogPostPage } from '../../../../../components/Pages';
import { JsonLd } from '../../../../../components/JsonLd';
import { getSiteData } from '../../../../../lib/server';
import { isLang, LANG_TAG, Lang } from '../../../../../lib/i18n/config';
import { CRUMBS, SITE_COPY } from '../../../../../lib/i18n/meta';
import { pageMeta, breadcrumbJsonLd, SITE_URL, isoDate } from '../../../../../lib/seo';
import { localePath } from '../../../../../lib/i18n/config';

type Props = { params: { lang: string; id: string } };

const find = async (lang: Lang, id: string) => {
  const { blogPosts } = await getSiteData(lang);
  return blogPosts.find((b) => b && String(b.id) === id);
};

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) return [];
  const { blogPosts } = await getSiteData(params.lang);
  return blogPosts.filter((b) => b && b.id != null).map((b) => ({ id: String(b.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const post = await find(lang, params.id);
  if (!post) return { title: SITE_COPY[lang].notFoundTitle, robots: { index: false } };
  return pageMeta({ lang, title: `${post.title} | ${SITE_COPY[lang].blogSuffix}`, description: post.excerpt, path: `/blog/${post.id}`, image: post.image, type: 'article' });
}

export default async function Page({ params }: Props) {
  const lang = isLang(params.lang) ? params.lang : 'es';
  const post = await find(lang, params.id);
  if (!post) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: CRUMBS[lang].blog, path: '/blog' }, { name: post.title, path: `/blog/${post.id}` }], lang)} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt,
        image: post.image, datePublished: isoDate(post.date), inLanguage: LANG_TAG[lang], articleSection: post.category,
        mainEntityOfPage: `${SITE_URL}${localePath(lang, `/blog/${post.id}`)}`,
        author: { '@type': 'Organization', name: 'Didusa SRL' },
        publisher: { '@type': 'Organization', name: 'Didusa SRL', logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` } },
      }} />
      <BlogPostPage />
    </>
  );
}
