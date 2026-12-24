import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    category: z.enum(['Vereinsleben', 'Wettkämpfe', 'Veranstaltungen']),
    image: image().optional(),
    imageAlt: z.string().optional(),
    imageAI: z.enum(['generated', 'modified']).optional(),
  }),
});

export const collections = { news };
