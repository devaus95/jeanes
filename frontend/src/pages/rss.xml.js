import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const blogPosts = await getCollection('blog');
	const columnPosts = await getCollection('columns');
	const practiceProblems = await getCollection('practice');

	const items = [
		...blogPosts.map((post) => ({
			...post.data,
			link: `/blog/${post.id}/`,
			title: post.data.title,
		})),
		...columnPosts.map((post) => ({
			...post.data,
			link: `/columns/${post.data.column}/${post.id}/`,
			title: post.data.title,
		})),
		...practiceProblems.map((problem) => ({
			title: problem.data.title,
			description: problem.data.description,
			pubDate: new Date().toISOString(),
			link: `/practice/${problem.id.split('/').pop().replace(/\.(md|mdx)$/, '')}/`,
		})),
	]
		.sort((a, b) => new Date(b.pubDate).valueOf() - new Date(a.pubDate).valueOf());

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items,
	});
}
