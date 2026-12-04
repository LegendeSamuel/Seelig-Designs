import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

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
  }),
});

export const collections = { projekte };
