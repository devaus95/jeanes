import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { practiceProblems } from '../data/practice';

export async function GET(context) {
	const blogPosts = await getCollection('blog');
	const columnPosts = await getCollection('columns');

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
			title: problem.title,
			description: problem.description,
			pubDate: new Date().toISOString(),
			link: `/practice/${problem.slug}/`,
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
