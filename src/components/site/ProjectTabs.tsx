'use client';

import { useState, type CSSProperties } from 'react';
import { ScrollLinked } from '@/components/motion/ScrollLinked';
import { CoverImage } from './Img';
import { SiteLink } from './SiteLink';

type Layout = 'desktop' | 'tablet' | 'phone';
type Tab = 'land' | 'build' | 'invest';

interface Picture {
  src: string;
  width: number;
  height: number;
}

const picture = (src: string, width: number, height: number): Picture => ({ src: `/images/${src}`, width, height });

const INTERIOR = picture('TFYkNaFa2bYR5lTTiTTDSDZZg.png', 1024, 1024);
const HOUSE = picture('hJe8QNTOrHdYl7fdo70f4uumIkk.jpeg', 1920, 1080);
const LEAF = 'M 18 0 L 8 0 C 3.582 0 0 3.582 0 8 L 0 18 L 10 18 C 14.418 18 18 14.418 18 10 Z';

const TABS: Record<Tab, { label: string; box: string; heading: string; text: string; href: string; side: Picture; main: Picture }> = {
  land: {
    label: 'Real Estate',
    box: 'evc-1rlinl6-container',
    heading: 'Own Landed Properties',
    text: 'Secure Your Future with Premium Land Investments: Building Wealth, Stability, and Legacy through Strategic Property Ownership',
    href: '/buy-land',
    side: picture('1QjWnUkT9GjD2XLNe1e1Ew4yVQ0.png', 1024, 1536),
    main: INTERIOR
  },
  build: {
    label: 'Build Projects',
    box: 'evc-vjbw5u-container',
    heading: 'Build a House',
    text: 'From Vision to Reality: A Complete Guide to Planning, Designing, and Constructing Your Dream Home',
    href: '/build-projects',
    side: picture('9IN1jYrpzI99sCiFYCdb003DOjU.png', 1228, 1228),
    main: HOUSE
  },
  invest: {
    label: 'Investment',
    box: 'evc-1pilg7a-container',
    heading: 'Investments',
    text: 'Strategic Solutions for Sustainable Growth: Unlocking Opportunities, Managing Risks, and Building Wealth for a Secure Future',
    href: '/investment',
    side: picture('TOQ7g6OvUPmgfXBKJvsaRXkn0Go.jpeg', 626, 417),
    main: picture('5xc0pCxLe0ADV2zfxX2widD6F2I.jpg', 675, 1200)
  }
};

// Smaller layouts change a heading and two pictures as well as the arrangement.
const COMPACT: Record<'tablet' | 'phone', Record<Tab, { variant: string; heading?: string; main: Picture }>> = {
  tablet: {
    land: { variant: 'evc-v-wqsfy4', heading: 'Own Landed', main: INTERIOR },
    build: { variant: 'evc-v-1vpp264', main: INTERIOR },
    invest: { variant: 'evc-v-1hve8oe', main: INTERIOR }
  },
  phone: {
    land: { variant: 'evc-v-6tfr4t', heading: 'Own Land', main: INTERIOR },
    build: { variant: 'evc-v-jyspa7', main: HOUSE },
    invest: { variant: 'evc-v-1xfduip', main: picture('yZm1x1nqYQDtPAFFYAQQrPSBYzw.jpg', 640, 391) }
  }
};
const DESKTOP: Record<Tab, string> = { land: 'evc-v-1tyw1uh', build: 'evc-v-v48q1y', invest: 'evc-v-lpic0e' };

const SPRING = { stiffness: 250, damping: 60, mass: 1 };
const INVEST_IMAGE_BOX = 'evc-10vuri6';

export function ProjectTabs({ layout }: { layout: Layout }) {
  const [active, setActive] = useState<Tab>('land');
  const tab = TABS[active];
  const compact = layout === 'desktop' ? undefined : COMPACT[layout][active];
  const main = compact?.main ?? tab.main;
  const radius = layout === 'phone' ? 24 : 64;
  const fontWeight = layout === 'desktop' || active === 'land' ? 800 : 700;
  const imageBox = layout === 'phone' && active === 'invest' ? INVEST_IMAGE_BOX : 'evc-1uh50bq';

  return (
    <div className={`evc-6GXqk evc-1tyw1uh ${compact?.variant ?? DESKTOP[active]}`} style={{ width: '100%' }}>
      <div className="evc-kane0s">
        {layout === 'desktop' && (
          <div className="evc-1s4eb1w">
            <div className="evc-epcqdk project-badge">
              <svg className="evc-11z78iq" viewBox="0 0 18 18" aria-hidden="true">
                <path d={LEAF} fill="rgb(204, 211, 217)" />
              </svg>
              <div className="evc-pptc5u">
                <p className="evc-text project-badge-label">About</p>
              </div>
            </div>
          </div>
        )}
        <ScrollLinked className="evc-170hp0e" spring={SPRING} from={{ y: 40 }}>
          <p className="evc-text project-heading" style={{ '--evc-font-weight': fontWeight } as CSSProperties}>
            {compact?.heading ?? tab.heading}
          </p>
        </ScrollLinked>
        <ScrollLinked className="evc-z55q48" spring={SPRING} from={{ y: 40 }}>
          <p className={`evc-text project-text is-${layout}-${active}`}>{tab.text}</p>
        </ScrollLinked>
        <ScrollLinked className="evc-1pm23wp-container" spring={SPRING} from={{ y: 40 }}>
          <div className="evc-G7TyZ evc-v-qijx81" style={{ display: 'contents' }}>
            <SiteLink className="evc-qijx81 evc-1o383ss" href={tab.href} style={{ backgroundColor: 'rgb(245, 127, 37)', borderRadius: 24 }}>
              <div className="evc-1dzv1qw">
                <p className="evc-text project-link">See More</p>
              </div>
            </SiteLink>
          </div>
        </ScrollLinked>
      </div>

      <ScrollLinked className="evc-1xwbwdf" spring={SPRING} from={{ y: 32 }}>
        {layout === 'desktop' && (
          <div className="evc-1yuehfk" style={{ borderRadius: 64 }}>
            <CoverImage key={tab.side.src} {...tab.side} sizes="410px" />
          </div>
        )}
        <div className="evc-126m5o0" style={{ borderRadius: radius }}>
          <div className={imageBox} style={{ borderRadius: imageBox === INVEST_IMAGE_BOX ? 64 : radius }}>
            <CoverImage key={main.src} {...main} sizes="(max-width: 767.98px) 100vw, 726px" />
          </div>
        </div>
      </ScrollLinked>

      <div className="evc-1bwqehf" role="tablist" data-hide-scrollbars="true">
        {(Object.keys(TABS) as Tab[]).map((id) => (
          <div key={id} className={TABS[id].box}>
            <div className={`evc-qprCR ${id === active ? 'evc-v-11pplvf' : 'evc-v-28iskt'}`} style={{ display: 'contents' }}>
              <button type="button" role="tab" aria-selected={id === active} className="evc-28iskt project-tab" onClick={() => setActive(id)}>
                <span className="evc-17t5f8z">
                  <span className="evc-text project-tab-label">{TABS[id].label}</span>
                </span>
                <span className="evc-1ao91bz project-tab-line" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
