import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'IA y datos',
      'Rentabilidad y carta',
      'Experiencia y Mystery Shopping',
      'Franquicias y marketing',
    ]),
    pubDate: z.coerce.date(),
    readTime: z.string(),
    author: z.string().default('Juan Pablo Del Alcázar Ponce'),
    coverImage: z.string(),
    coverAlt: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
