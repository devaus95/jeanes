import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			tags: z.array(z.string()).optional().default([]),
			featured: z.boolean().optional().default(false),
		}),
});

const columns = defineCollection({
	// 每个子目录是一个专栏，专栏下可以有多个章节
	loader: glob({ base: './src/content/columns', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// 专栏元数据：用于专栏列表页展示（在每个专栏目录下的 index.md 中定义）
			column: z.string(),           // 所属专栏 id（目录名）
			cover: z.optional(image()),   // 专栏封面图（只在 index.md 中设置）
			order: z.number().optional().default(0), // 章节排序
			parent: z.string().optional(), // 父章节 slug（用于构建多级目录树，不填则为一级）
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).optional().default([]),
		}),
});

const algorithm = defineCollection({
	loader: glob({ base: './src/content/algorithm', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		tags: z.array(z.string()).optional().default([]),
		relatedProblems: z.array(z.string()).optional().default([]),
		group: z.string().optional().default('其他'),
		order: z.number().optional().default(0),
	}),
});

const practice = defineCollection({
	loader: glob({ base: './src/content/practice', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		tags: z.array(z.string()).optional().default([]),
		difficulty: z.enum(['简单', '中等', '困难']),
		group: z.string().optional().default('其他'),
		order: z.number().optional().default(0),
		sampleInput: z.string().optional().default(''),
		sampleOutput: z.string().optional().default(''),
	}),
});

export const collections = { blog, columns, algorithm, practice };
