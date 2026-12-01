/**
 * CDN cache headers for generated images (Satori/ImageResponse).
 *
 * ImageResponse is the most CPU-expensive thing a function does. These let
 * Vercel's CDN serve repeat requests for a day (and stale for a week while it
 * refreshes in the background) instead of re-rendering on every hit.
 */
export const IMAGE_CDN_CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
} as const;

/** For images that never change between deploys (icons). */
export const IMMUTABLE_CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=31536000, immutable',
} as const;
