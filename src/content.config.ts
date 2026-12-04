import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Kurzfassung für den Lebenslauf. Pflicht, sobald ein Projekt im CV stehen soll:
 * Der CV liest diese Zeilen, statt eigene Projekttexte zu pflegen.
 */
const cvEntry = z.object({
  title: z.string(),
  note: z.string().optional(),
  points: z.array(z.string()).default([]),
});

const projekte = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projekte" }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    role: z.string(),
    period: z.string(),
    year: z.number(),
    metric: z.string(),
    metricLabel: z.string(),
    badge: z.enum(["verantwortet", "ki", "nachbau"]),
    status: z.string(),
    stack: z.array(z.string()),
    order: z.number(),
    featured: z.boolean().default(false),
    cover: z.enum(["workflow", "chart", "pdf", "console", "server", "crystal", "weather"]),
    limit: z.string(),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
    cv: cvEntry.optional(),
  }),
});

export const collections = { projekte };
