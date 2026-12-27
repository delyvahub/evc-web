import { useEffect, useState } from 'react';
import { MARKETPLACE_URL } from '@/data/site';

/** The running discount, as set in the marketplace admin console. */
export interface Offer {
  code: string;
  percent: number;
  image: string | null;
  endsAt: string | null;
  plots: { estate: string; size: string; was: number; now: number }[];
}

/** undefined while loading, null when nothing is running. */
export function useOffer() {
  const [offer, setOffer] = useState<Offer | null | undefined>(undefined);
  useEffect(() => {
    fetch(new URL('/api/offer', MARKETPLACE_URL))
      .then((res) => res.json())
      .then((data) => setOffer(data.offer ?? null))
      .catch(() => setOffer(null));
  }, []);
  return offer;
}

export const offerUntil = (offer: Offer) =>
  offer.endsAt
    ? new Date(offer.endsAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Lagos' })
    : null;
