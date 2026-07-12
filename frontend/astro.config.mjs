// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://devaus95.github.io',
	base: '/jeanes/',
	outDir: '../docs',
	integrations: [
		tailwind({
			applyBaseStyles: false, // 我们自己控制基础样式
		}),
		mdx(),
		sitemap()
	],
	markdown: {
		shikiConfig: {
			// 跟随站点主题：自动 + 暗色双主题
			themes: {
				light: 'github-light',
				dark: 'github-dark',
			},
			defaultColor: false, // 让我们用 CSS 控制 dark 主题切换
			wrap: true,
		},
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
