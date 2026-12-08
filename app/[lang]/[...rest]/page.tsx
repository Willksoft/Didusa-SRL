import { notFound } from 'next/navigation';

/** Cualquier dirección que no exista cae aquí para mostrar la página 404 en el idioma correcto. */
export const generateStaticParams = () => [];

export default function Page() {
  notFound();
}
