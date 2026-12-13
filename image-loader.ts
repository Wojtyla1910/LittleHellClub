import type { ImageLoaderProps } from 'next/image';

/**
 * Serves files prepared by scripts/images.mjs. On-demand resizing on the host
 * could delay the hero photo by several seconds, static files do not.
 * "/_next/static/media/hero.<hash>.jpg" + 800 -> "/img/hero-800.webp"
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const name = src.split('/').pop()?.split('.')[0];
  return `/img/${name}-${width}.webp`;
}
