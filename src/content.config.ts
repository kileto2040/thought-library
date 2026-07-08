import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),

	schema: ({ image }) =>
		z.object({
			// 基本資訊
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),

			// 思想圖書館核心欄位
			questions: z.array(z.string()).optional(),
			concepts: z.array(z.string()).optional(),

			status: z
				.enum(['萌芽', '整理中', '思考中', '暫時結論', '重新修正'])
				.optional(),

			// 擴充欄位
			references: z.array(z.string()).optional(),
			origin: z.string().optional(),
			series: z.string().optional(),
			tags: z.array(z.string()).optional(),
			draft: z.boolean().optional(),
		}),
});

export const collections = { blog };