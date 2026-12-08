'use client';
import React from 'react';
import Image from 'next/image';

/** Hosts cuyo contenido el optimizador de Next puede procesar (deben coincidir con next.config.js). */
const OPTIMIZABLE = [/^images\.unsplash\.com$/, /^res\.cloudinary\.com$/, /^upload\.wikimedia\.org$/, /\.supabase\.co$/];

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: string;
  width: number;
  height: number;
  /** Lo emite el código existente como `fetchpriority="high"`; aquí se traduce a `priority` */
  fetchpriority?: 'high' | 'low' | 'auto';
  quality?: number;
};

const DEFAULT_SIZES = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw';

/**
 * Imagen optimizada: tamaños responsivos, WebP/AVIF, ancho y alto reservados y caché larga.
 * Las direcciones de otros dominios (que alguien pegue en el panel) se muestran sin optimizar para que nunca se rompan.
 */
export const Img = ({ src, alt = '', width, height, fetchpriority, quality = 70, sizes = DEFAULT_SIZES, loading, decoding, className, ...rest }: Props) => {
  let optimizable = false;
  try {
    optimizable = src.startsWith('/') || OPTIMIZABLE.some((re) => re.test(new URL(src).hostname));
  } catch { /* URL inválida: se muestra tal cual */ }

  if (!optimizable) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} width={width} height={height} loading={loading} decoding={decoding} className={className} {...rest} />;
  }
  const priority = fetchpriority === 'high';
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      quality={quality}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : loading}
      className={className}
      {...(rest as object)}
    />
  );
};
