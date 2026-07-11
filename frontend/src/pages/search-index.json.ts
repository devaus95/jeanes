import { getCollection } from 'astro:content';

export async function GET() {
  const blogPosts = await getCollection('blog');
  const columnsPosts = await getCollection('columns');

  // blog 文章
  const blogIndex = blogPosts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    slug: `/blog/${post.id}`,
    tags: post.data.tags ?? [],
    tagsStr: (post.data.tags ?? []).join(' '),
    date: post.data.pubDate.toISOString().split('T')[0],
    kind: 'blog',
  }));

  // 专栏文章（包含 index 和章节）
  const columnsIndex = columnsPosts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    slug: post.data.order === 0
      ? `/columns/${post.data.column}/`
      : `/columns/${post.data.column}/${post.id.replace(`${post.data.column}/`, '').replace(/\.(md|mdx)$/, '')}/`,
    tags: post.data.tags ?? [],
    tagsStr: (post.data.tags ?? []).join(' '),
    date: post.data.pubDate.toISOString().split('T')[0],
    kind: 'column',
  }));

  const index = [...blogIndex, ...columnsIndex];

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json' },
  });
}
