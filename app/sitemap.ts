import type { MetadataRoute } from 'next';
import { TOOLS_DATA } from '@/lib/tools-data';

const STATIC_PAGES = ['/about', '/contact', '/privacy-policy', '/disclaimer', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.APP_URL || 'https://gta6tools.com').replace(/\/$/, '');
  const now = new Date();

  const homeEntry: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];

  const toolEntries: MetadataRoute.Sitemap = TOOLS_DATA.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [...homeEntry, ...toolEntries, ...staticEntries];
}
