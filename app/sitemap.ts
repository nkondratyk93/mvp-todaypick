import type { MetadataRoute } from 'next';

const blogSlugs = [
  'things-to-do-when-bored-at-home',
  'how-to-beat-decision-fatigue',
  'todaypick-vs-bored-button-vs-random-activity',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://todaypick.no-humans.app',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://todaypick.no-humans.app/app',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://todaypick.no-humans.app/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...blogSlugs.map((slug) => ({
      url: `https://todaypick.no-humans.app/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: 'https://todaypick.no-humans.app/privacy',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://todaypick.no-humans.app/terms',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
