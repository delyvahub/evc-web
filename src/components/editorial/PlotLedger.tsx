'use client';

import { useState } from 'react';
import { PROPERTIES } from '@/data/properties';
import { Img } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

const naira = (text: string) => Number(text.replace(/[^\d]/g, ''));

const PLOTS = PROPERTIES.filter((p) => p.status === 'Available' && p.priceHighlight)
  .map((p) => ({ ...p, price: naira(p.priceHighlight!) }))
  .sort((a, b) => a.price - b.price);

/** Slider stops: every listed price, so each move changes what is shown. */
const STOPS = [...new Set(PLOTS.map((p) => p.price))];
const short = (value: number) => `₦${Number((value / 1_000_000).toFixed(2))}M`;

/** Every available estate on one price scale, narrowed by budget. */
export function PlotLedger() {
  const [stop, setStop] = useState(STOPS.length - 1);
  const max = STOPS[stop]!;
  const shown = PLOTS.filter((p) => p.price <= max);
  // Square-root scale, so the lower-priced plots stay readable beside the homes.
  const top = Math.sqrt(PLOTS[PLOTS.length - 1]!.price);

  return (
    <div>
      <div className="ed-budget">
        <label htmlFor="budget">
          My budget <output>{stop === STOPS.length - 1 ? 'Any amount' : `up to ${short(max)}`}</output>
        </label>
        <input id="budget" type="range" min={0} max={STOPS.length - 1} value={stop} aria-valuetext={`up to ${short(max)}`} onChange={(event) => setStop(Number(event.target.value))} />
      </div>
      <p className="ed-count" aria-live="polite">
        {shown.length} of {PLOTS.length} estates
      </p>
      <ul className="ed-ledger">
        {shown.map((p) => (
          <li key={p.slug}>
            <SiteLink href={`/${p.slug}`}>
              <span className="ed-thumb">
                <Img src={p.cardImage} width={192} height={192} sizes="96px" alt="" />
              </span>
              <span className="ed-ledger-name">
                <strong>{p.name}</strong>
                <small>
                  {p.shortLocation.replace(/\.$/, '')} · {p.titleDocument}
                </small>
              </span>
              <span className="ed-ledger-bar" aria-hidden="true">
                <i style={{ width: `${(Math.sqrt(p.price) / top) * 100}%` }} />
              </span>
              <span className="ed-ledger-price">
                <strong>{p.priceHighlight}</strong>
                <small>{p.priceUnit}</small>
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
