import '../../index.css';
import { DataProvider } from '../../context/DataContext';
import { LangProvider } from '../../lib/i18n/context';
import { getSiteData } from '../../lib/server';

export const revalidate = 300;

/** El panel de administración es solo en español y no se indexa. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const data = await getSiteData('es');
  return (
    <html lang="es-DO">
      <body>
        <LangProvider lang="es">
          <DataProvider initial={data}>{children}</DataProvider>
        </LangProvider>
      </body>
    </html>
  );
}
