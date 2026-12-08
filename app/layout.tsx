import type { Metadata, Viewport } from 'next';
import '../index.css';
import { DataProvider } from '../context/DataContext';
import { MaintenanceGate } from '../components/MaintenanceGate';
import { JsonLd } from '../components/JsonLd';
import { getSiteData } from '../lib/server';
import { organizationJsonLd, SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, ogImage } from '../lib/seo';

export const revalidate = 300;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: 'Didusa SRL | Aire Acondicionado y Ductos HVAC en República Dominicana', template: '%s | Didusa SRL' },
  description: 'Didusa SRL diseña e instala aire acondicionado, ductos, climatización HVAC, aislamiento térmico y sheetrock en Punta Cana y toda República Dominicana. Cotice por WhatsApp: +1 (829) 208-8107.',
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: SITE_URL + '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { type: 'website', locale: 'es_DO', siteName: SITE_NAME, url: SITE_URL + '/', images: [ogImage(DEFAULT_OG_IMAGE)] },
  twitter: { card: 'summary_large_image' },
  verification: { google: 'UxCYyNxcU0mi0VwXBWm7sZeU2eFq1orGORhra2bJiY0' },
  manifest: '/manifest.json',
  icons: { icon: '/favicon.svg', apple: '/icon-192.png' },
};

export const viewport: Viewport = { themeColor: '#0069b8', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const data = await getSiteData();
  return (
    <html lang="es-DO">
      <head>
        <link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/public-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <JsonLd data={organizationJsonLd(data)} />
        <DataProvider initial={data}>
          <MaintenanceGate>{children}</MaintenanceGate>
        </DataProvider>
      </body>
    </html>
  );
}
