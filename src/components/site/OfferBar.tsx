'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { OFFER, offerLive } from '@/data/offer';
import { SiteLink } from './SiteLink';

/** Top strip announcing the current offer. Closing it lasts for the visit. */
export function OfferBar() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => setShow(offerLive() && sessionStorage.getItem('evc-offer') !== 'closed'), []);
  useEffect(() => {
    document.documentElement.toggleAttribute('data-offer', show && pathname !== '/offer');
  }, [show, pathname]);

  if (!show || pathname === '/offer') return null;

  return (
    <aside className="offer-bar" aria-label="Current offer">
      <SiteLink href="/offer" className="offer-bar-link">
        <span className="offer-bar-tag">10% off</span>
        <span>
          All new sales <span className="offer-bar-wide">until {OFFER.until}</span>
        </span>
        <span className="offer-bar-more">See details →</span>
      </SiteLink>
      <button
        type="button"
        aria-label="Close offer"
        onClick={() => {
          sessionStorage.setItem('evc-offer', 'closed');
          setShow(false);
        }}
      >
        ×
      </button>
    </aside>
  );
}
