import type { APIRoute } from 'astro';
import { siteConfig } from '@/config/site';
import { appItems, blogPosts, privacyPolicies, workProjects } from '@/data/site-content';

interface SitemapEntry {
  path: string;
  lastModified: string;
}

export const GET: APIRoute = () => {
  const today = new Date().toISOString().split('T')[0];

  const staticRoutes: SitemapEntry[] = Object.entries(siteConfig.routes)
    .filter(([, enabled]) => enabled)
    .map(([route]) => ({
      path: route,
      lastModified: today,
    }));

  const blogs: SitemapEntry[] = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastModified: post.publishedAt,
  }));

  const works: SitemapEntry[] = workProjects.map((project) => ({
    path: `/work/${project.slug}`,
    lastModified: project.publishedAt,
  }));

  const apps: SitemapEntry[] = appItems.map((app) => ({
    path: `/apps/${app.slug}`,
    lastModified: app.publishedAt,
  }));

  const policies: SitemapEntry[] = privacyPolicies.map((policy) => ({
    path: `/apps/privacy-policy/${policy.slug}`,
    lastModified: policy.updatedAt,
  }));

  const entries = [...staticRoutes, ...blogs, ...works, ...apps, ...policies];

  const renderUrlBlock = (loc: string, idUrl: string, enUrl: string, lastModified: string) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastModified}</lastmod>
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${idUrl}" />
  </url>`;

  const urlBlocks = entries.flatMap((entry) => {
    const idUrl = `${siteConfig.baseURL}${entry.path !== '/' ? entry.path : ''}`;
    const enUrl = `${siteConfig.baseURL}/en${entry.path !== '/' ? entry.path : ''}`;
    return [
      renderUrlBlock(idUrl, idUrl, enUrl, entry.lastModified),
      renderUrlBlock(enUrl, idUrl, enUrl, entry.lastModified),
    ];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlBlocks.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
