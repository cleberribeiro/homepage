import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Coleção única para PT e EN, artigos e TILs.
 * Arquivos: src/content/<idioma>/<slug>.mdx  →  id = "<idioma>/<slug>"
 */
const notes = defineCollection({
  loader: glob({ base: './src/content', pattern: '{pt,en}/**/[^_]*.mdx' }),
  schema: z.object({
    title: z.string().min(1),
    type: z.enum(['article', 'til']),
    date: z.coerce.date(),
    tags: z.array(z.string().min(1)),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
    /** Opcional: liga traduções com slugs diferentes (padrão: o próprio slug). */
    translationKey: z.string().optional(),
  }),
});

export const collections = { notes };
