'use client';
import React from 'react';
import NextLink from 'next/link';
import { usePathname, useParams as useNextParams } from 'next/navigation';
import { useLang } from '../lib/i18n/context';
import { localePath, parsePath } from '../lib/i18n/config';

const isInternal = (to: string) => to.startsWith('/') && !to.startsWith('//');

/** Enlace interno: añade el prefijo del idioma actual (/en/...) cuando hace falta. */
export const Link = ({ to, children, ...rest }: { to: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) => {
  const lang = useLang();
  return <NextLink href={isInternal(to) ? localePath(lang, to) : to} {...rest}>{children}</NextLink>;
};

/** Ruta interna de la página actual, sin prefijo de idioma. */
export const useLocation = () => ({ pathname: parsePath(usePathname() ?? '/').path });
export const useParams = () => (useNextParams() ?? {}) as Record<string, string | undefined>;
