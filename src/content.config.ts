import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    series: z.string(),
    partInSeries: z.number().optional(),
    publishedAt: z.coerce.date(),
    rssGuid: z.url().optional(),
  }),
});

export const collections = { blog };
