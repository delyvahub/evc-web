'use client';

import { useEffect, useState } from 'react';
import { OFFER, offerLive } from '@/data/offer';
import { SiteLink } from './SiteLink';

export function OfferDetails() {
  const [ended, setEnded] = useState(false);
  useEffect(() => setEnded(!offerLive()), []);

  return (
    <main id="main" className="offer">
      <SiteLink href="/" className="offer-home">← Back to EVC</SiteLink>
      {ended ? (
        <>
          <h1>This offer has ended</h1>
          <p>Ask us about current prices.</p>
        </>
      ) : (
        <div className="offer-grid">
          <img src="/images/offer/december-2026.jpg" width={1080} height={1350} alt={`EVC special discount: 10% off all new sales until ${OFFER.until}`} />
          <div>
            <h1>10% off all new sales</h1>
            <p>Until {OFFER.until}. Terms and conditions apply.</p>
            {OFFER.estates.map((estate) => (
              <section key={estate.name}>
                <h2>{estate.name}</h2>
                <p className="offer-place">{estate.place}</p>
                <ul>
                  {estate.plots.map(([size, was, now]) => (
                    <li key={size}>
                      <span>{size}</span>
                      <span>
                        <s aria-label={`Usual price ${was}`}>{was}</s> <strong>{now}</strong>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <a className="offer-cta" href="https://wa.me/2348064924874?text=Hello%20EVC%2C%20I%20would%20like%20the%2010%25%20December%20discount." target="_blank" rel="noopener noreferrer">
              Claim on WhatsApp
            </a>
            <p className="offer-place">Or call +234 708 293 8870.</p>
          </div>
        </div>
      )}
    </main>
  );
}
