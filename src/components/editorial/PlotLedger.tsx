'use client';

import { useState } from 'react';
import { PROPERTIES } from '@/data/properties';
import { Img } from '@/components/site/Img';
import { SiteLink } from '@/components/site/SiteLink';

const naira = (text: string) => Number(text.replace(/[^\d]/g, ''));

const PLOTS = PROPERTIES.filter((p) => p.status === 'Available' && p.priceHighlight)
  .map((p) => ({ ...p, price: naira(p.priceHighlight!) }))
  .sort((a, b) => a.price - b.price);

const BUDGETS = [
  { label: 'Everything', max: Infinity },
  { label: 'Up to ₦2M', max: 2_000_000 },
  { label: 'Up to ₦5M', max: 5_000_000 },
  { label: 'Up to ₦20M', max: 20_000_000 }
];

/** Every available estate on one price scale, narrowed by budget. */
export function PlotLedger() {
  const [max, setMax] = useState(Infinity);
  const shown = PLOTS.filter((p) => p.price <= max);
  // Square-root scale, so the lower-priced plots stay readable beside the homes.
  const top = Math.sqrt(PLOTS[PLOTS.length - 1]!.price);

  return (
    <div>
      <div className="ed-filter" role="group" aria-label="Filter by budget">
        {BUDGETS.map((budget) => (
          <button key={budget.label} type="button" aria-pressed={max === budget.max} onClick={() => setMax(budget.max)}>
            {budget.label}
          </button>
        ))}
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
