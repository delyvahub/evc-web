'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const LABELS = ['Timely Updates', 'Exclusive Offers', 'Product Highlights'];

/** Marks the element holding all three sign-up tags, whichever breakpoint variant is rendered. */
export function TagRow() {
  const pathname = usePathname();

  useEffect(() => {
    const mark = () => {
      document.querySelectorAll<HTMLElement>('.news-card').forEach((card) => {
        card.querySelectorAll<HTMLElement>('.evc-text').forEach((leaf) => {
          if (leaf.textContent?.trim() !== LABELS[0]) return;
          let row = leaf.parentElement;
          while (row && row !== card && !LABELS.every((label) => row!.textContent?.includes(label))) row = row.parentElement;
          if (row && row !== card) row.classList.add('tag-row');
        });
      });
    };
    mark();
    const later = window.setTimeout(mark, 1200);
    return () => window.clearTimeout(later);
  }, [pathname]);

  return null;
}
