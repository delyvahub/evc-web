'use client';

import { Ticker } from '@/components/motion/Ticker';
import { CoverImage } from '@/components/site/Img';

const LOGOS = [
  ['M4wgDNOJYbxlPkLINNrLRz4Xqw', 1095, 229],
  ['UsmupdXlDIirjWUi9CJhSJc9sA8', 1543, 473],
  ['e3GKNtNOB8XOLxxvzSmyD5xmvKc', 793, 196],
  ['tUq4UPMXnfD1GXrLOfcptyZmI', 777, 241],
  ['ZfW9MXU3RJkYBV5jH90qXilliw', 749, 332],
  ['d0Mw3brjuAZRPUD4yCWRCfY471o', 2973, 802]
] as const;

/** The estate logos on an endless strip, like the press logos on the home page. */
export function LogoStrip() {
  return (
    <div className="logo-strip">
      <Ticker speed={40} gap={20} padding={10} fade>
        {LOGOS.map(([file, width, height]) => (
          <div key={file} className="logo-chip">
            <CoverImage src={`/images/${file}.png`} width={width} height={height} sizes="220px" fit="contain" />
          </div>
        ))}
      </Ticker>
    </div>
  );
}
