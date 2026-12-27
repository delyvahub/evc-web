'use client';

import { useState } from 'react';

const CHECKS = [
  'I have walked the plot, or someone I trust has.',
  'I have seen the title document.',
  'My own lawyer has checked it with the issuing authority.',
  'I know the plot size, the full price and every extra fee.',
  'I have the payment plan and its dates in writing.',
  'The account I am paying is in EVC’s name.'
];

/** A buyer's own checks before paying. Nothing is stored or sent. */
export function PayChecklist() {
  const [done, setDone] = useState<string[]>([]);
  const left = CHECKS.length - done.length;

  return (
    <div className="ed-checks">
      <ul>
        {CHECKS.map((check) => (
          <li key={check}>
            <label>
              <input type="checkbox" checked={done.includes(check)} onChange={() => setDone((now) => (now.includes(check) ? now.filter((c) => c !== check) : [...now, check]))} />
              <span>{check}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="ed-checks-score" aria-live="polite">
        <b>{left}</b>
        <span>{left === 0 ? 'left. Keep every receipt when you pay.' : left === 1 ? 'check left before you pay.' : 'checks left before you pay.'}</span>
      </p>
    </div>
  );
}
