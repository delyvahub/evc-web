'use client';

import { usePathname } from 'next/navigation';
import type { PointerEvent } from 'react';
import { SiteLink } from '@/components/site/SiteLink';
import { PROPERTIES } from '@/data/properties';

const WHATSAPP = 'https://wa.me/2348064924874';
const PHONE = '+2347082938870';
const EMAIL = 'contact@evcng.com';

const OFFICES = [
  { city: 'Ilorin', lines: ['Plot 7A, Adelodun Road,', 'Bodunde Street Flower Garden G.R.A, Ilorin.'] },
  { city: 'Ibadan', lines: ['Plot 11, Oluyoro Avenue,', 'Off Awolowo Rd, Bodija, Ibadan, Oyo State.'] }
];

const LINKS = [
  ['Why EVC', '/why-us'],
  ['Portfolio', '/portfolio'],
  ['Buy Land', '/buy-land'],
  ['Build Projects', '/build-projects'],
  ['Investment', '/investment'],
  ['Blog', '/evc-blog'],
  ['Marketplace', 'https://marketplace.evcng.com/'],
  ['Book Inspection', '/book-inspection']
] as const;

// Estates that can be bought first, then the sold-out record. "The Providence" is listed by its three sites.
const PLOTS = PROPERTIES.filter((p) => p.slug !== 'the-providence').sort((a, b) => a.status.localeCompare(b.status));

/** Lets the wordmark and the plot under the pointer catch its light. */
function lamp(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  for (const el of [event.currentTarget, (event.target as HTMLElement).closest<HTMLElement>('.foot-plot')]) {
    if (!el) continue;
    const box = el.getBoundingClientRect();
    el.style.setProperty('--x', `${event.clientX - box.left}px`);
    el.style.setProperty('--y', `${event.clientY - box.top}px`);
  }
}

export function SiteFooter({ layout }: { layout: 'desktop' | 'tablet' | 'phone' }) {
  const pathname = usePathname();
  const open = PLOTS.filter((p) => p.status === 'Available').length;

  return (
    <footer className={`foot foot-${layout}`} onPointerMove={lamp}>
      <div className="foot-inner">
        <div className="foot-hero">
          <h2 className="foot-headline">
            Your plot is <em>waiting.</em>
          </h2>
          <div className="foot-actions">
            <SiteLink className="foot-button is-solid" href="/book-inspection">
              Book an inspection
            </SiteLink>
            <SiteLink className="foot-button" href={WHATSAPP} target="_blank">
              Chat on WhatsApp
            </SiteLink>
          </div>
        </div>

        <p className="foot-caption">
          {open} estates open now, {PLOTS.length - open} sold out
        </p>
        <ul className="foot-plots">
          {PLOTS.map((plot) => (
            <li key={plot.slug}>
              <SiteLink className={`foot-plot${plot.status === 'Available' ? ' is-open' : ''}${pathname === `/${plot.slug}` ? ' is-here' : ''}`} href={`/${plot.slug}`}>
                <span className="foot-plot-name">{plot.name}</span>
                <span className="foot-plot-place">{plot.shortLocation}</span>
                <span className="foot-plot-status">{plot.status}</span>
              </SiteLink>
            </li>
          ))}
        </ul>

        <div className="foot-columns">
          <div>
            <p className="foot-blurb">We are a company that specializes in building construction and passionate about bringing designs to live.</p>
            <p>
              <SiteLink href={`mailto:${EMAIL}`}>{EMAIL}</SiteLink>
              <br />
              <SiteLink href={`tel:${PHONE}`}>+234 708 293 8870</SiteLink> (Mon to Fri)
            </p>
          </div>
          {OFFICES.map((office) => (
            <address key={office.city}>
              <strong>{office.city} office</strong>
              {office.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          ))}
          <ul className="foot-links">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <SiteLink href={href}>{label}</SiteLink>
              </li>
            ))}
          </ul>
        </div>

        <svg className="foot-mark" viewBox="0 0 300 92" aria-hidden="true">
          <text x="150" y="84" textAnchor="middle" textLength="296" lengthAdjust="spacingAndGlyphs">
            EVC
          </text>
        </svg>
        <div className="foot-mark-light" aria-hidden="true">
          <svg viewBox="0 0 300 92">
            <text x="150" y="84" textAnchor="middle" textLength="296" lengthAdjust="spacingAndGlyphs">
              EVC
            </text>
          </svg>
        </div>

        <div className="foot-base">
          <span>© 2025 EVCng, All Rights Reserved</span>
          <SiteLink href="/privacy-policy">Privacy Policy, Terms &amp; Conditions</SiteLink>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
