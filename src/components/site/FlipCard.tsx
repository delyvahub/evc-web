'use client';

import { useState } from 'react';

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

/** Card that turns over when its corner button is pressed. */
export function FlipCard({ front, back, icon, frontColor, backColor, textColor, frontSize, backSize }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flip-card" style={{ color: textColor }}>
      <div className={flipped ? 'is-flipped' : undefined}>
        <div aria-hidden={flipped} style={{ backgroundColor: frontColor, fontSize: frontSize, fontWeight: 800 }}>
          {front}
        </div>
        <div aria-hidden={!flipped} style={{ backgroundColor: backColor, fontSize: backSize, fontWeight: 600 }}>
          {back}
        </div>
      </div>
      <button type="button" aria-label="Turn card over" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
        {icon}
      </button>
    </div>
  );
}
