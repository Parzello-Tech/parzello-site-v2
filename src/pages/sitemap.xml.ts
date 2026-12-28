import type { APIRoute } from 'astro';
import { siteConfig } from '@/config/site';
import { appItems, blogPosts, workProjects } from '@/data/site-content';

interface SitemapEntry {
  url: string;
  lastModified: string;
}

export const GET: APIRoute = () => {
  const today = new Date().toISOString().split('T')[0];

  const staticRoutes: SitemapEntry[] = Object.entries(siteConfig.routes)
    .filter(([, enabled]) => enabled)
    .map(([route]) => ({
      url: `${siteConfig.baseURL}${route !== '/' ? route : ''}`,
      lastModified: today,
    }));

  const blogs: SitemapEntry[] = blogPosts.map((post) => ({
    url: `${siteConfig.baseURL}/blog/${post.slug}`,
    lastModified: post.publishedAt,
  }));

  const works: SitemapEntry[] = workProjects.map((project) => ({
    url: `${siteConfig.baseURL}/work/${project.slug}`,
    lastModified: project.publishedAt,
  }));

  const apps: SitemapEntry[] = appItems.map((app) => ({
    url: `${siteConfig.baseURL}/apps/${app.slug}`,
    lastModified: app.publishedAt,
  }));

  const entries = [...staticRoutes, ...blogs, ...works, ...apps];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.url}</loc>
    <lastmod>${entry.lastModified}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
