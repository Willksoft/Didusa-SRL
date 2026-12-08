'use client';
import React from 'react';
import NextLink from 'next/link';
import { usePathname, useParams as useNextParams } from 'next/navigation';

/** Enlace interno con la misma firma que usaba react-router (`to`). */
export const Link = ({ to, children, ...rest }: { to: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) => (
  <NextLink href={to} {...rest}>{children}</NextLink>
);

export const useLocation = () => ({ pathname: usePathname() ?? '/' });
export const useParams = () => (useNextParams() ?? {}) as Record<string, string | undefined>;
