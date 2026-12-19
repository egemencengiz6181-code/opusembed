import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts live in src/content/blog/<lang>/<file>.md.
// `key` ties the translations of one article together; `seoSlug` is the URL slug in that language.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string().optional(),
      description: z.string().max(170),
      lang: z.enum(['en', 'tr', 'de']),
      key: z.string(),
      seoSlug: z.string(),
      category: z.enum(['fundamentals', 'engineering', 'indoor']),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      links: z.array(z.object({ title: z.string(), href: z.string() })).default([]),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
