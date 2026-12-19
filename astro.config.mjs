// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.opusembedded.com',
  // Keep the existing URL structure (no trailing slash) so current Google rankings carry over.
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', tr: 'tr', de: 'de' } },
      changefreq: 'monthly',
      priority: 0.7,
    }),
  ],
  image: { responsiveStyles: true },
});
