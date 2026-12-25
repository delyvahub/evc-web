import type { Metadata } from 'next';
import { SITE_META } from '@/data/site';

interface PageMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export function pageMetadata({ path, title, description, noindex }: PageMeta): Metadata {
  const url = `${SITE_META.url}${path}`;
  const images = [{ url: SITE_META.ogImage }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_META.name, url, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
    ...(noindex ? { robots: { index: false, follow: false } } : {})
  };
}
