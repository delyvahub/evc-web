'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { PROPERTIES } from '@/data/properties';

/** Stamps each project card with Available or Sold Out, read from the property data by its link. */
export function ProjectStatus() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== '/' && pathname !== '/buy-land') return;
    for (const link of document.querySelectorAll<HTMLAnchorElement>('#main a[href]')) {
      if (link.closest('nav, footer')) continue;
      const slug = new URL(link.href, location.origin).pathname.replace(/^\/|\/$/g, '');
      const property = PROPERTIES.find((p) => p.slug === slug);
      const card = property && link.closest<HTMLElement>('[class*="-container"]:not([class*="-container"] [class*="-container"])');
      if (!property || !card || card.offsetHeight < 300 || card.querySelector(':scope > .estate-badge')) continue;
      card.dataset.status = property.status === 'Sold Out' ? 'sold' : 'available';
      if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
      const badge = document.createElement('span');
      badge.className = 'estate-badge';
      badge.textContent = property.status;
      card.append(badge);
    }
  }, [pathname]);

  return null;
}
