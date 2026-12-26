'use client';

import { useEffect, useRef, useState } from 'react';

const STAGES = [
  { name: 'Planning', text: 'We start with how you will live: the plot, the budget, the number of rooms and the date you want to move in.', ask: 'Bring your plot details and a budget range.' },
  { name: 'Design', text: 'Drawings turn the brief into rooms, elevations and structure, so changes are made on paper, where they cost least.', ask: 'Approve the floor plan before anything else.' },
  { name: 'Engineering', text: 'Foundations, frame, drainage and power are worked out for the ground you are building on.', ask: 'Ask what the soil means for your foundation.' },
  { name: 'Construction', text: 'The building goes up in stages, with quality and safety held to the same standard at each one.', ask: 'Agree what you will see at each stage and when.' },
  { name: 'Operation', text: 'Services are switched on and checked in use: water, power, drainage and access.', ask: 'Walk every room and test it before handover.' },
  { name: 'Maintenance', text: 'A building is looked after for as long as it is lived in. EVC offers maintenance after the work is done.', ask: 'Keep your drawings; repairs go faster with them.' }
];

/** One line drawing per stage; each stays on the sheet once reached. */
const LINES = [
  ['M20 300H380', 'M60 300v-8M340 300v-8M60 314H340M60 308v12M340 308v12'],
  ['M80 300V170H320V300', 'M66 176L200 80L334 176'],
  ['M80 300v24H120v-24M280 300v24h40v-24', 'M80 232H320M200 170V300'],
  ['M112 190h56v30h-56zM232 190h56v30h-56z', 'M112 250h56v30h-56zM224 300v-50h40v50'],
  ['M140 190v30M112 205h56M260 190v30M232 205h56', 'M278 127V92h22v51'],
  ['M28 300v-40M28 262c-22 0-22-44 0-44s22 44 0 44', 'M362 300v-28M362 274c-16 0-16-32 0-32s16 32 0 32']
];

export function BuildStages() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.stage));
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    items.current.forEach((item) => item && seen.observe(item));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="ed-build">
      <figure className="ed-sheet">
        <svg viewBox="0 0 400 340" role="img" aria-label={`Elevation drawing at the ${STAGES[active]!.name.toLowerCase()} stage`}>
          {LINES.map((paths, stage) =>
            paths.map((d) => <path key={d} d={d} pathLength={1} className={stage <= active ? 'is-drawn' : undefined} />)
          )}
        </svg>
        <figcaption>
          <span>Stage {active + 1} of 6</span>
          <strong>{STAGES[active]!.name}</strong>
        </figcaption>
      </figure>
      <ol className="ed-stages">
        {STAGES.map((stage, i) => (
          <li key={stage.name} data-stage={i} ref={(el) => void (items.current[i] = el)} className={i === active ? 'is-active' : undefined}>
            <h3>
              {i + 1}. {stage.name}
            </h3>
            <p>{stage.text}</p>
            <p className="ed-ask">{stage.ask}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
