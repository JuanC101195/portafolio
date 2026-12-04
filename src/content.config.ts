import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    categoria: z.enum(['universidad', 'empresa', 'personal']),
    stack: z.array(z.string()),
    rol: z.string(),
    anio: z.number(),
    enlaces: z
      .object({
        repo: z.string().url().optional(),
        demo: z.string().url().optional(),
      })
      .optional(),
    destacado: z.boolean().default(false),
  }),
});

export const collections = { proyectos };
