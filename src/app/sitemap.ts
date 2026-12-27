import type { MetadataRoute } from 'next';
import { SITE_META } from '@/data/site';
import { PROPERTIES } from '@/data/properties';
import { ARTICLES } from '@/data/articles';

const STATIC_ROUTES = [
  '',
  '/portfolio',
  '/why-us',
  '/buy-land',
  '/build-projects',
  '/investment',
  '/book-inspection',
  '/contact',
  '/evc-blog',
  '/exchange',
  '/privacy-policy',
  '/become-a-realtor'
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_META.url}${route || '/'}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8
  }));

  const propertyEntries: MetadataRoute.Sitemap = PROPERTIES.map((p) => ({
    url: `${SITE_META.url}/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7
  }));

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((a) => ({
    url: `${SITE_META.url}/evc-blog/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6
  }));

  return [...staticEntries, ...propertyEntries, ...articleEntries];
}
