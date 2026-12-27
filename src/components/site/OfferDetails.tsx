'use client';

import { offerUntil, useOffer } from '@/data/offer';
import { SiteLink } from './SiteLink';

const money = (n: number) => '₦' + n.toLocaleString('en-NG');

export function OfferDetails() {
  const offer = useOffer();
  const until = offer ? offerUntil(offer) : null;
  const estates = [...new Set(offer?.plots.map((p) => p.estate))];
  // The December flyer belongs to that campaign only.
  const flyer = offer?.code === 'DEC10';

  return (
    <main id="main" className="offer">
      <SiteLink href="/" className="offer-home">← Back to EVC</SiteLink>
      {offer === undefined ? (
        <p>Loading the current offer…</p>
      ) : offer === null ? (
        <>
          <h1>No offer is running right now</h1>
          <p>Prices are back to normal. Ask us about current prices.</p>
        </>
      ) : (
        <div className={flyer ? 'offer-grid' : undefined}>
          {flyer && <img src="/images/offer/december-2026.jpg" width={1080} height={1350} alt={`EVC special discount: ${offer.percent}% off`} />}
          <div>
            <h1>
              {offer.percent}% off {estates.length ? 'selected plots' : 'all new sales'}
            </h1>
            <p>{until && `Until ${until}. `}Terms and conditions apply.</p>
            {estates.map((estate) => (
              <section key={estate}>
                <h2>{estate}</h2>
                <ul>
                  {offer.plots
                    .filter((p) => p.estate === estate)
                    .map((p) => (
                      <li key={p.size}>
                        <span>{p.size}</span>
                        <span>
                          <s aria-label={`Usual price ${money(p.was)}`}>{money(p.was)}</s> <strong>{money(p.now)}</strong>
                        </span>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
            <a className="offer-cta" href="https://wa.me/2348064924874?text=Hello%20EVC%2C%20I%20would%20like%20to%20claim%20the%20current%20discount." target="_blank" rel="noopener noreferrer">
              Claim on WhatsApp
            </a>
            <p className="offer-place">Or call +234 708 293 8870.</p>
          </div>
        </div>
      )}
    </main>
  );
}
