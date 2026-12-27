'use client';

import { useRef, useState } from 'react';

const TITLES = [
  { tab: 'C of O', name: 'Certificate of Occupancy', text: 'Issued by the state Governor, or the Minister in the FCT. It records a statutory right to occupy for a stated term.', ask: 'Ask for the certificate number and search it at the lands registry.' },
  { tab: 'C of O in view', name: 'C of O in view', text: 'The certificate has not been issued yet.', ask: 'Ask what stage the application is at and see proof of it.' },
  { tab: 'R of O', name: 'Right of Occupancy', text: 'The grant that comes before a certificate.', ask: 'In the FCT, ask whether an Area Council grant has been regularised.' },
  { tab: 'Survey', name: 'Registered survey', text: 'A plan by a licensed surveyor showing exactly where the land is. It identifies the land; it does not prove ownership by itself.', ask: 'Ask your own surveyor to confirm the coordinates on site.' },
  { tab: 'Assignment', name: 'Deed of assignment', text: 'The document that transfers the seller’s interest to you.', ask: 'Register it and obtain the required consent.' }
];

/** One title term at a time, with what to ask for. */
export function TitleExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (step: number) => {
    const next = (active + step + TITLES.length) % TITLES.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="ed-titles">
      <div
        role="tablist"
        aria-label="Land title terms"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
      >
        {TITLES.map((title, i) => (
          <button key={title.tab} id={`title-tab-${i}`} ref={(el) => void (tabs.current[i] = el)} type="button" role="tab" aria-selected={i === active} aria-controls={`title-panel-${i}`} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
            {title.tab}
          </button>
        ))}
      </div>
      {TITLES.map((title, i) => (
        <div key={title.tab} id={`title-panel-${i}`} role="tabpanel" aria-labelledby={`title-tab-${i}`} hidden={i !== active}>
          <h3>{title.name}</h3>
          <p>{title.text}</p>
          <p className="ed-ask">{title.ask}</p>
        </div>
      ))}
    </div>
  );
}
