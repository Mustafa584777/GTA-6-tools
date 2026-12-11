import type { MetadataRoute } from 'next';
import { TOOLS_DATA } from '@/lib/tools-data';
import { GUIDES_DATA } from '@/lib/guides-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.APP_URL || 'https://leonidahub.com').replace(/\/$/, '');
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

  const guideEntries: MetadataRoute.Sitemap = GUIDES_DATA.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...homeEntry, ...toolEntries, ...guideEntries];
}
