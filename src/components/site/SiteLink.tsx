'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AnchorHTMLAttributes } from 'react';

/** Client-side navigation for site pages, a safe plain anchor for everything else. */
export function SiteLink({ href, target, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const pathname = usePathname();
  if (!href) return <a {...props} />;
  if (!href.startsWith('/')) {
    return <a href={href} target={target} rel={target === '_blank' ? 'noopener' : undefined} {...props} />;
  }
  const current = href.split('#')[0] === pathname ? { 'data-evc-page-link-current': 'true' } : {};
  return <Link href={href} target={target} rel={target === '_blank' ? 'noopener' : undefined} {...current} {...props} />;
}
