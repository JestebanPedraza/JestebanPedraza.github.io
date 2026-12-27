import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // El id queda como "es/repuestos-arenas": idioma + slug.
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      category: z.enum(['web', 'backend', 'data']),
      context: z.string(),
      stack: z.array(z.string()),
      order: z.number(),
      /** Dibujo de la miniatura cuando no hay captura. */
      cover: z.enum(['app', 'system', 'layers', 'data']).default('app'),
      /** Textos del dibujo: 5 para `system`, 4 para `layers`. */
      coverLabels: z.array(z.string()).default([]),
      /** Genera página propia con el cuerpo del Markdown. */
      caseStudy: z.boolean().default(false),
      /** Proyecto sin código ni sitio público. */
      isPrivate: z.boolean().default(false),
      url: z.url().optional(),
      repo: z.url().optional(),
      desktopImage: image().optional(),
      mobileImage: image().optional(),
      desktopAlt: z.string().optional(),
      mobileAlt: z.string().optional(),
    }),
});

export const collections = { projects };
