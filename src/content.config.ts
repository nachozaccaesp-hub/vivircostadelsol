import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { municipios } from './sitio.js';

const slugs = municipios.map((m) => m.slug) as [string, ...string[]];
const foto = z.strictObject({
  archivo: z.string().startsWith('/fotos/'),
  alt: z.string().min(10),
  credito: z.string().min(3),
  permiso: z.string().min(10), // quién lo dio y cuándo, o la licencia
});

const actos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/actos' }),
  schema: z.strictObject({
    estado: z.enum(['pendiente', 'verificado']), // "pendiente" nunca sale en la web
    titulo: z.string().min(3).max(90),
    tipo: z.enum(['teatro', 'musica', 'danza', 'exposicion', 'cine', 'letras', 'fiesta', 'visita']),
    municipio: z.enum(slugs),
    lugar: z.string(),
    direccion: z.string().optional(),
    inicio: z.coerce.date(),
    fin: z.coerce.date(),
    hora: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    horario: z.string().optional(),
    precio: z.string().optional(), // si la fuente no lo dice, no se pone
    gratis: z.boolean().default(false),
    resumen: z.string().min(20).max(110),
    fuente: z.url(), // organizador, sala o vendedor oficial
    fuenteNombre: z.string(),
    entradas: z.url().optional(),
    verificado: z.coerce.date(),
    foto: foto.optional(),
  }).refine((a) => a.fin >= a.inicio, { message: 'La fecha de fin es anterior a la de inicio' })
    .refine((a) => a.tipo === 'exposicion' ? !!a.horario : !!a.hora, { message: 'Falta la hora (o el horario, si es una exposición)' }),
});

const historias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/historias' }),
  schema: z.strictObject({
    estado: z.enum(['pendiente', 'verificado']),
    titulo: z.string().max(80),
    entradilla: z.string().max(240),
    fecha: z.coerce.date(),
    municipio: z.enum(slugs),
    fuentes: z.array(z.strictObject({ nombre: z.string(), url: z.url() })).min(1),
    foto: foto.optional(),
  }),
});

// Planes que valen todo el año. "revisado" es la última vez que se comprobaron horarios y precios.
const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.strictObject({
    estado: z.enum(['pendiente', 'verificado']),
    titulo: z.string().max(80),
    entradilla: z.string().max(240),
    municipio: z.enum(slugs).optional(), // sin municipio, la guía vale para toda la costa
    fecha: z.coerce.date(),
    revisado: z.coerce.date(),
    fuentes: z.array(z.strictObject({ nombre: z.string(), url: z.url() })).min(1),
    foto: foto.optional(),
  }),
});

export const collections = { actos, historias, guias };
