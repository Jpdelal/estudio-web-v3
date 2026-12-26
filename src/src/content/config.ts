import { defineCollection, z } from 'astro:content';

export const BLOG_CATEGORIES = [
  'Operación y rentabilidad',
  'Clientes y reservas',
  'Marketing gastronómico',
  'Tecnología e IA',
  'Experiencia y Mystery Shopping',
  'Tendencias y marcas',
] as const;

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(BLOG_CATEGORIES),
    pubDate: z.coerce.date(),
    readTime: z.string(),
    author: z.string().default('Juan Pablo Del Alcázar Ponce'),
    coverImage: z.string(),
    coverAlt: z.string(),
    featured: z.boolean().default(false),
    legacyUrl: z.string().optional(),
  }),
});

export const collections = { blog };
