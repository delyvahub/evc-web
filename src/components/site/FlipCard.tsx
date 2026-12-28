'use client';

import { useState, type PointerEvent } from 'react';

interface FlipCardProps {
  front: string;
  back: string;
  icon: string;
  frontColor: string;
  backColor: string;
  textColor: string;
  frontSize: number;
  backSize: number;
}

/** Degrees the card leans towards a mouse pointer at its edges. */
const TILT = 8;

/** Card that turns over when pressed anywhere, and leans towards a mouse pointer. */
export function FlipCard({ front, back, icon, frontColor, backColor, textColor, frontSize, backSize }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - box.top) / box.height) * TILT}deg`);
    card.style.setProperty('--tilt-y', `${((event.clientX - box.left) / box.width - 0.5) * TILT}deg`);
  };
  const settle = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  };

  return (
    <div
      className={flipped ? 'flip-card is-flipped' : 'flip-card'}
      style={{ color: textColor }}
      onPointerMove={lean}
      onPointerLeave={settle}
    >
      <div className="flip-inner">
        <div className="flip-face" aria-hidden={flipped} style={{ backgroundColor: frontColor, fontSize: frontSize, fontWeight: 800 }}>
          {front}
          <span className="flip-icon" aria-hidden="true">{icon}</span>
        </div>
        <div className="flip-face flip-back" aria-hidden={!flipped} style={{ backgroundColor: backColor, fontSize: backSize, fontWeight: 600 }}>
          {back}
          <span className="flip-icon" aria-hidden="true">↺</span>
        </div>
      </div>
      <button type="button" className="flip-toggle" aria-label={`Turn card over: ${front}`} aria-pressed={flipped} onClick={() => setFlipped(!flipped)} />
    </div>
  );
}
