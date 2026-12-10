import type { MetadataRoute } from 'next';
import { projects } from './project-data';
import { siteUrl } from './seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/resume/', ...projects.map(({ slug }) => `/projects/${slug}/`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
