import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const blogPosts = await getCollection('blog');
	const columnPosts = await getCollection('columns');

	const items = [...blogPosts, ...columnPosts]
		.map((post) => ({
			...post.data,
			link: post.collection === 'blog' ? `/blog/${post.id}/` : `/columns/${post.data.column}/${post.id}/`,
		}))
		.sort((a, b) => new Date(b.pubDate).valueOf() - new Date(a.pubDate).valueOf());

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items,
	});
}
