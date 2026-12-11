import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../config/site';

export async function GET(context: APIContext) {
  const [guides, knowledge, troubleshooting, reviews] = await Promise.all([
    getCollection('guides'),
    getCollection('knowledge'),
    getCollection('troubleshooting'),
    getCollection('reviews'),
  ]);

  const items = [
    ...guides.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: new Date(e.data.publishedAt),
      link: `/guides/${e.id}/`,
    })),
    ...knowledge.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: new Date(e.data.publishedAt),
      link: `/knowledge/${e.id}/`,
    })),
    ...troubleshooting.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: new Date(e.data.publishedAt),
      link: `/troubleshooting/${e.id}/`,
    })),
    ...reviews.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: new Date(e.data.publishedAt),
      link: `/reviews/${e.id}/`,
    })),
  ];

  return rss({
    title: SITE.fullTitle,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items,
    customData: '<language>zh-cn</language>',
  });
}
