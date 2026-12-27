'use client';

import { useEffect, useRef, useState } from 'react';
import { Img } from '@/components/site/Img';

const STEPS = [
  { name: 'Shortlist', text: 'Pick two or three estates that fit your budget and the reason you are buying: to build, to farm or to hold.', image: '/images/estates/capital-gardens/plots.jpg', alt: 'Marked plots on an estate' },
  { name: 'Inspect', text: 'Walk the land, or send someone you trust. Confirm the plot you are being offered.', image: '/images/estates/capital-gardens/roads.jpg', alt: 'Estate roads between plots' },
  { name: 'Verify', text: 'Ask for the title document and check it with the authority that issued it, with your own lawyer.', image: '/images/estates/capital-gardens/gate-house.jpg', alt: 'Estate gate house' },
  { name: 'Pay the company', text: 'Pay only into an account in EVC’s name, never to a person, and keep every receipt.', image: '/images/estates/grandville/gate.jpg', alt: 'Grandville estate entrance' },
  { name: 'Collect your papers', text: 'Follow up until your allocation and transfer documents are in your hands.', image: '/images/estates/grandville/detached.jpg', alt: 'Detached house on an estate' }
];

/** The five buying steps: the picture stays put and changes as each step is reached. */
export function InspectionWalk() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // On phones the picture sits above the words, so a step counts once it is below it.
    const line = window.matchMedia('(max-width: 767px)').matches ? '-70% 0px -30% 0px' : '-50% 0px -50% 0px';
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
      },
      { rootMargin: line }
    );
    items.current.forEach((item) => item && seen.observe(item));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="ed-walk">
      <figure className="ed-walk-stage">
        {STEPS.map((step, i) => (
          <span key={step.name} className={i === active ? 'ed-walk-shot is-on' : 'ed-walk-shot'} aria-hidden={i !== active}>
            <Img src={step.image} width={1200} height={1400} sizes="(max-width: 767px) 100vw, 520px" alt={step.alt} />
          </span>
        ))}
        <figcaption>
          <b>{active + 1}</b>
          <span>{STEPS[active]!.name}</span>
          <nav aria-label="Buying steps">
            {STEPS.map((step, i) => (
              <button
                key={step.name}
                type="button"
                aria-label={step.name}
                aria-current={i === active ? 'step' : undefined}
                onClick={() => items.current[i]?.scrollIntoView({ block: window.matchMedia('(max-width: 767px)').matches ? 'end' : 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
              />
            ))}
          </nav>
        </figcaption>
      </figure>
      <ol className="ed-walk-steps">
        {STEPS.map((step, i) => (
          <li key={step.name} data-step={i} ref={(el) => void (items.current[i] = el)} className={i === active ? 'is-active' : undefined}>
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
