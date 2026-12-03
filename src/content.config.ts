import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    url: z.string(),
    silo: z.string(),
    siloName: z.string(),
    kind: z.enum(['article', 'hub']),
    ogImage: z.string().optional(),
    noindex: z.boolean().optional(),
    datePublished: z.string().optional(),
    dateModified: z.string().optional(),
    // Optional ranked-list schema (ItemList) for listicles. Order = rank.
    itemList: z
      .array(z.object({ name: z.string(), url: z.string().url(), description: z.string().optional() }))
      .optional(),
    // Optional FAQPage schema. Opt-in per page only; must mirror the visible FAQ on the page.
    // scripts/validate-schema.mjs only allows FAQPage on paths in FAQ_ALLOWED_PATHS.
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { articles };
