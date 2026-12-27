'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { offerUntil, useOffer } from '@/data/offer';
import { SiteLink } from './SiteLink';

/** Top strip announcing the current offer. Closing it lasts for the visit. */
export function OfferBar() {
  const offer = useOffer();
  const [closed, setClosed] = useState(true);
  const pathname = usePathname();
  const show = !!offer && !closed && pathname !== '/offer';

  useEffect(() => setClosed(!!offer && sessionStorage.getItem('evc-offer') === offer.code), [offer]);
  useEffect(() => {
    document.documentElement.toggleAttribute('data-offer', show);
  }, [show]);

  if (!show) return null;
  const until = offerUntil(offer);

  return (
    <aside className="offer-bar" aria-label="Current offer">
      <SiteLink href="/offer" className="offer-bar-link">
        <span className="offer-bar-tag">{offer.percent}% off</span>
        <span>
          {offer.plots.length ? 'Selected plots' : 'All new sales'} {until && <span className="offer-bar-wide">until {until}</span>}
        </span>
        <span className="offer-bar-more">See details →</span>
      </SiteLink>
      <button
        type="button"
        aria-label="Close offer"
        onClick={() => {
          sessionStorage.setItem('evc-offer', offer.code);
          setClosed(true);
        }}
      >
        ×
      </button>
    </aside>
  );
}
