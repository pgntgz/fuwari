import { defineCollection, z } from "astro:content";

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().nullable().optional().default(""),
		image: z.string().nullable().optional().transform((v) => v ?? ""),
		tags: z.array(z.string()).nullable().optional().transform((v) => v ?? []),
		category: z.string().optional().nullable().default(""),
		lang: z.string().nullable().optional().transform((v) => v ?? ""),
		alias: z.string().nullable().optional().transform((v) => v ?? undefined),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	schema: z.object({}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
};
