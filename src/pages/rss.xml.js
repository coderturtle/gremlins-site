import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

// Catalog feed — cheap now, valuable once Gremlins start clearing the bar.
export async function GET(context) {
  const gremlins = await getCollection('gremlins');
  return rss({
    title: 'gremlins.io',
    description: 'Proven, portable Gremlin workflow definitions.',
    site: context.site,
    items: gremlins
      .sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf())
      .map((g) => ({
        title: `${g.data.name} (${g.data.status})`,
        description: g.data.tagline,
        link: `/gremlins/${g.data.slug}/`,
        pubDate: g.data.published,
      })),
  });
}
