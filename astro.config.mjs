// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

const SITE = 'https://www.opusembedded.com';
const HREFLANG = { en: 'en', tr: 'tr', de: 'de' };
const prefix = (lang) => (lang === 'en' ? '' : `/${lang}`);

// Blog posts and categories use a different slug per language, so the sitemap
// plugin can't pair them up by path. Build the translation groups here instead.
function blogGroups() {
  const groups = {};
  for (const lang of Object.keys(HREFLANG)) {
    let files = [];
    try { files = readdirSync(new URL(`./src/content/blog/${lang}/`, import.meta.url)); } catch { continue; }
    for (const f of files.filter((x) => x.endsWith('.md'))) {
      const src = readFileSync(new URL(`./src/content/blog/${lang}/${f}`, import.meta.url), 'utf8');
      const key = src.match(/^key:\s*(.+)$/m)?.[1].trim();
      const slug = src.match(/^seoSlug:\s*(.+)$/m)?.[1].trim();
      if (key && slug && !/^draft:\s*true/m.test(src)) (groups[`post:${key}`] ??= {})[lang] = `${SITE}${prefix(lang)}/blog/${slug}`;
    }
  }
  const cats = JSON.parse(readFileSync(new URL('./src/data/blog-categories.json', import.meta.url), 'utf8'));
  for (const [key, byLang] of Object.entries(cats)) {
    for (const [lang, c] of Object.entries(byLang)) (groups[`cat:${key}`] ??= {})[lang] = `${SITE}${prefix(lang)}/blog/${c.slug}`;
  }
  const byUrl = new Map();
  for (const g of Object.values(groups)) for (const url of Object.values(g)) byUrl.set(url, g);
  return byUrl;
}
const BLOG = blogGroups();

export default defineConfig({
  site: SITE,
  // Keep the existing URL structure (no trailing slash) so current Google rankings carry over.
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: HREFLANG },
      changefreq: 'monthly',
      priority: 0.7,
      serialize(item) {
        const g = BLOG.get(item.url.replace(/\/$/, ''));
        if (g) {
          item.links = Object.entries(g).map(([lang, url]) => ({ lang: HREFLANG[lang], url }));
          item.changefreq = 'weekly';
        }
        return item;
      },
    }),
  ],
  image: { responsiveStyles: true },
});
