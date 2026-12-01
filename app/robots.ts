import type { MetadataRoute } from 'next';

/**
 * robots.txt — prerendered at build time (no function runs per request).
 *
 * Before this file existed, /robots.txt was a 404 rendered by the server, and
 * crawlers had no guidance, so they walked API routes, generated images and
 * every query-string variant of /search.
 *
 * Search engines and link-preview bots may crawl the public content pages.
 * AI-training crawlers are opted out entirely.
 */

// Never useful to any crawler: API calls, admin, internal previews, image
// generators, and the infinite /search?q=… space.
const PRIVATE_PATHS = [
  '/api/',
  '/admin',
  '/preview/',
  '/sentry-example-page',
  '/search',
  '/*/instagram',
  '/*/instagram-feed',
  '/*/share-image',
];

// Crawlers that collect AI training data. Opting out costs no search ranking.
const AI_TRAINING_BOTS = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'CCBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bytespider',
  'Amazonbot',
  'meta-externalagent',
  'FacebookBot',
  'cohere-ai',
  'cohere-training-data-crawler',
  'Diffbot',
  'omgili',
  'Timpibot',
  'ImagesiftBot',
];

// Link-preview fetchers must still reach spread pages and their OG images,
// or shared readings lose their preview card.
const LINK_PREVIEW_BOTS = [
  'Twitterbot',
  'facebookexternalhit',
  'LinkedInBot',
  'Slackbot',
  'Discordbot',
  'TelegramBot',
  'WhatsApp',
  'Bluesky',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_TRAINING_BOTS, disallow: '/' },
      { userAgent: LINK_PREVIEW_BOTS, allow: '/', disallow: PRIVATE_PATHS },
      {
        userAgent: '*',
        allow: '/',
        // Saved spreads are personal readings: shareable by link, not for indexing.
        disallow: [...PRIVATE_PATHS, '/spreads/'],
      },
    ],
    host: 'https://tarottalks.app',
  };
}
