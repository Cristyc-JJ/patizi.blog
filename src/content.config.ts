import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  pillar: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  publishedAt: z.string(),
  updatedAt: z.string(),
  evidenceTier: z.string().default('编辑部独立整理与核对'),
  readingTime: z.string().default('8 分钟'),
  targetKeyword: z.string(),
  faqs: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .default([]),
  relatedLinks: z
    .array(
      z.object({
        title: z.string(),
        href: z.string(),
      })
    )
    .default([]),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: articleSchema,
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: articleSchema,
});

const troubleshooting = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/troubleshooting' }),
  schema: articleSchema,
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: articleSchema.extend({
    brandSlug: z.string().optional(),
  }),
});

export const collections = {
  guides,
  knowledge,
  troubleshooting,
  reviews,
};
