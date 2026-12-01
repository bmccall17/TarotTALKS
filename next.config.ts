import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pi.tedcdn.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/spreads',
        destination: '/',
        permanent: false,
      },
    ];
  },
  async rewrites() {
    // Card/talk share images used to be opengraph-image/twitter-image file
    // conventions, which silently overrode the static Supabase share images in
    // generateMetadata and re-ran Satori on every crawler/preview fetch. They
    // now live at a plain, CDN-cached /share-image route. These rewrites keep
    // the old URLs (admin share-image generator, campaign scripts, old posts)
    // working. The OG and Twitter designs were identical, so both map to one.
    return [
      { source: '/cards/:slug/opengraph-image', destination: '/cards/:slug/share-image' },
      { source: '/cards/:slug/twitter-image', destination: '/cards/:slug/share-image' },
      { source: '/talks/:slug/opengraph-image', destination: '/talks/:slug/share-image' },
      { source: '/talks/:slug/twitter-image', destination: '/talks/:slug/share-image' },
      { source: '/spreads/:id/twitter-image', destination: '/spreads/:id/opengraph-image' },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "bmccall17",

  project: "tarottalks",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
