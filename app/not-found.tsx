import Link from 'next/link';

export const metadata = { title: 'Página no encontrada', robots: { index: false } };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-galv px-6 text-center text-ducto">
      <p className="display text-[clamp(4rem,12vw,9rem)] text-frio">404</p>
      <h1 className="display mt-2 text-3xl">No encontramos esta página</h1>
      <p className="mt-4 max-w-[44ch] text-acero">Puede que el enlace haya cambiado. Vuelva al inicio o escríbanos por WhatsApp y le ayudamos.</p>
      <Link href="/" className="btn btn-azul mt-8">Volver al inicio</Link>
    </main>
  );
}
