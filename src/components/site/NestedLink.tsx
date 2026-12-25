'use client';

import { useRouter } from 'next/navigation';
import type { HTMLAttributes, KeyboardEvent, MouseEvent } from 'react';

/** A link inside a card that is itself a link, where nested anchors are not allowed. */
export function NestedLink({ href, ...props }: HTMLAttributes<HTMLSpanElement> & { href: string }) {
  const router = useRouter();
  const open = (event: MouseEvent | KeyboardEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (href.startsWith('/')) router.push(href);
    else window.location.assign(href);
  };
  return <span role="link" tabIndex={0} onClick={open} onKeyDown={(event) => event.key === 'Enter' && open(event)} {...props} />;
}
