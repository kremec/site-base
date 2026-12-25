import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

import { SITE_DESCRIPTION, SITE_TITLE } from "@/const/names";

export const GET: APIRoute = async (context) => {
  if (!context.site) {
    throw new Error("No site - check astro config");
  }
  const posts = await getCollection("blog");
  posts.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      // Preserve the IDs that subscribers received before the move to www.
      customData: post.data.rssGuid
        ? `<guid isPermaLink="true">${post.data.rssGuid}</guid>`
        : undefined,
      link: `/blog/${post.id}/`,
    })),
  });
};
