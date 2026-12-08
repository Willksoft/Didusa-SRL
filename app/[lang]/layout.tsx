import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../../index.css';
import { DataProvider } from '../../context/DataContext';
import { MaintenanceGate } from '../../components/MaintenanceGate';
import { JsonLd } from '../../components/JsonLd';
import { LangProvider } from '../../lib/i18n/context';
import { LANGS, LANG_TAG, OG_LOCALE, isLang, otherLang } from '../../lib/i18n/config';
import { SITE_COPY } from '../../lib/i18n/meta';
import { getSiteData, getAltSlugs } from '../../lib/server';
import { organizationJsonLd, SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, ogImage } from '../../lib/seo';

export const revalidate = 300;
export const dynamicParams = false;

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLang(params.lang)) return {};
  const lang = params.lang;
  const c = SITE_COPY[lang];
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: { default: c.defaultTitle, template: c.titleTemplate },
    description: c.defaultDescription,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: { telephone: true, email: true, address: true },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    openGraph: { type: 'website', locale: OG_LOCALE[lang], alternateLocale: [OG_LOCALE[otherLang(lang)]], siteName: SITE_NAME, images: [ogImage(DEFAULT_OG_IMAGE, lang)] },
    twitter: { card: 'summary_large_image' },
    verification: { google: 'UxCYyNxcU0mi0VwXBWm7sZeU2eFq1orGORhra2bJiY0' },
    manifest: '/manifest.json',
    icons: { icon: '/favicon.svg', apple: '/icon-192.png' },
  };
}

export const viewport: Viewport = { themeColor: '#0069b8', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const [data, alt] = await Promise.all([getSiteData(lang), getAltSlugs()]);
  return (
    <html lang={LANG_TAG[lang]}>
      <head>
        <link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/public-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <JsonLd data={organizationJsonLd(data, lang)} />
        <LangProvider lang={lang} alt={alt}>
          <DataProvider initial={data}>
            <MaintenanceGate>{children}</MaintenanceGate>
          </DataProvider>
        </LangProvider>
      </body>
    </html>
  );
}
