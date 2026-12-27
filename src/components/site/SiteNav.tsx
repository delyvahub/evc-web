'use client';

import { MARKETPLACE_URL } from '@/data/site';

import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CoverImage, Img } from './Img';
import { SiteLink } from './SiteLink';

type Layout = 'desktop' | 'tablet' | 'phone';

const MARKETPLACE = MARKETPLACE_URL;
const SPRING = { type: 'spring', stiffness: 500, damping: 60 } as const;

const LINKS = [
  { label: 'Why Us', href: '/why-us', box: 'evc-18vq2u7', text: 'evc-dtllsj' },
  { label: 'Marketplace', href: MARKETPLACE, box: 'evc-847urg', text: 'evc-1qsfgs0' },
  { label: 'Blog', href: '/evc-blog', box: 'evc-56j96a', text: 'evc-uq6smm' },
  { label: 'Book Inspection', href: '/book-inspection', box: 'evc-3a76y3', text: 'evc-km45rz', tone: 'is-navy' },
  { label: 'Become a Realtor', href: MARKETPLACE, box: 'evc-1xoj3ng', text: 'evc-iewdhj', tone: 'is-orange', newTab: true }
];

const PROJECTS = [
  { label: 'Buy Land', href: '/buy-land', box: 'evc-s8fpp1', text: 'evc-14vx15p', image: 'evc-16glmjl' },
  { label: 'Build Projects', href: '/build-projects', box: 'evc-ll558r', text: 'evc-17t1gyr', image: 'evc-1fqvm7l' },
  { label: 'Investment', href: '/investment', box: 'evc-1obq483', text: 'evc-cqpn7j', image: 'evc-1wejjmu' }
];

export function SiteNav({ layout }: { layout: Layout }) {
  return layout === 'desktop' ? <DesktopNav /> : <CompactNav layout={layout} />;
}

function DesktopNav() {
  return (
    <nav className="site-nav evc-wjTIE evc-3hafos evc-v-3hafos" aria-label="Main">
      <Logo className="evc-i2c4hh evc-m3tocm" />
      <div className="evc-1nud984">
        <PortfolioMenu />
        {LINKS.map((link) => (
          <NavLink key={link.label} {...link} />
        ))}
      </div>
      <ContactButton />
    </nav>
  );
}

/** Opens on hover or keyboard focus, closes on leave, Escape or navigation. */
function PortfolioMenu() {
  const [open, setOpen] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => () => clearTimeout(closing.current), []);

  const show = () => {
    clearTimeout(closing.current);
    setOpen(true);
  };
  const hide = () => {
    // Grace period while the pointer crosses the gap to the panel.
    closing.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      className="evc-n7jezb-container"
      onPointerEnter={show}
      onPointerLeave={hide}
      onFocus={show}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className={`evc-FLSJ5 evc-K5Rev evc-sgyDy evc-1n564ru ${open ? 'evc-v-fiaag0' : 'evc-v-1n564ru'}`}>
        <div className="evc-1ury5uf">
          <p className="evc-text evc-styles-preset-fsuixu nav-trigger">
            <SiteLink className="evc-text evc-styles-preset-l0yxrx" href="/portfolio" aria-expanded={open} aria-haspopup="true">
              Portfolio
            </SiteLink>
          </p>
        </div>
        <motion.svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden="true"
          initial={false}
          animate={{ rotate: open ? -180 : 0 }}
          transition={{ type: 'spring', stiffness: 600, damping: 40 }}
        >
          <path d="M 3 5.5 L 7 9.5 L 11 5.5" fill="transparent" strokeWidth="2" stroke="#aaa" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-dropdown"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={SPRING}
          >
            <ProjectLinks variant="evc-v-l60zub" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CompactNav({ layout }: { layout: Exclude<Layout, 'desktop'> }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  if (open) {
    return (
      <motion.nav
        className="site-nav is-open evc-wjTIE evc-3hafos evc-v-1gyajfn"
        aria-label="Main"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={SPRING}
      >
        <MenuButton open onClick={() => setOpen(false)} />
        <Logo className="evc-i2c4hh evc-m3tocm" />
        <div className="evc-1nud984">
          {LINKS.map((link, index) => (
            <NavLink key={link.label} {...link} divider={index < 3} />
          ))}
          <div className="evc-1n3hb32-container">
            <ProjectLinks variant="evc-v-1xhlwp6" images />
          </div>
        </div>
        <ContactButton />
      </motion.nav>
    );
  }

  return (
    <nav
      className={`site-nav evc-wjTIE evc-3hafos ${layout === 'phone' ? 'evc-v-13yc28r' : 'evc-v-kztjxc'}`}
      aria-label="Main"
    >
      <div className="evc-mk76h">
        {layout === 'phone' ? (
          <Logo className="evc-mp8f51 evc-m3tocm" sizes="79px" />
        ) : (
          <SiteLink className="evc-mp8f51 evc-m3tocm brand-logo" href="/" aria-label="EVC home">
            <div className="brand-light cover-image">
              <Img src="/images/WiBIxL9lfO7Y5JoMESN7Dxl1Iw.png" width={1838} height={689} sizes="79px" lazy={false} style={{ objectFit: 'contain' }} />
            </div>
            <div className="brand-dark cover-image">
              <Img src="/images/evc-logo-compact-dark.png" width={1838} height={689} sizes="79px" style={{ objectFit: 'contain' }} />
            </div>
          </SiteLink>
        )}
        <MenuButton open={false} onClick={() => setOpen(true)} />
      </div>
    </nav>
  );
}

function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      className={`nav-menu-button ${open ? 'evc-frowvk-container' : 'evc-zq83ku-container'}`}
      aria-expanded={open}
      aria-label={open ? 'Close menu' : 'Open menu'}
      onClick={onClick}
    >
      <motion.span initial={{ rotate: 0, y: open ? -4 : 0 }} animate={{ rotate: open ? -45 : 0, y: 0 }} transition={SPRING} />
      <motion.span initial={{ rotate: 0, y: open ? 4 : 0 }} animate={{ rotate: open ? 45 : 0, y: 0 }} transition={SPRING} />
    </motion.button>
  );
}

function Logo({ className, sizes = '116px' }: { className: string; sizes?: string }) {
  return (
    <SiteLink className={`${className} brand-logo`} href="/" aria-label="EVC home">
      <div className="brand-light cover-image">
        <Img src="/images/Ocs5ycFPrY1OrwO0VlsaYGvY.png" width={1896} height={710} sizes={sizes} lazy={false} style={{ objectFit: 'contain' }} />
      </div>
      <div className="brand-dark cover-image">
        <Img src="/images/evc-logo-dark.png" width={1896} height={710} sizes={sizes} style={{ objectFit: 'contain' }} />
      </div>
    </SiteLink>
  );
}

interface NavLinkProps {
  label: string;
  href: string;
  box: string;
  text: string;
  tone?: string;
  newTab?: boolean;
  divider?: boolean;
}

function NavLink({ label, href, box, text, tone = '', newTab, divider }: NavLinkProps) {
  return (
    <SiteLink className={`${box} evc-m3tocm${divider ? ' has-divider' : ''}`} href={href} target={newTab ? '_blank' : undefined}>
      <div className={text}>
        <p className={`evc-text nav-link ${tone}`}>{label}</p>
      </div>
    </SiteLink>
  );
}

function ProjectLinks({ variant, images }: { variant: string; images?: boolean }) {
  return (
    <div className={`nav-projects evc-qms7X evc-MGvZv evc-sgyDy evc-l60zub ${variant}`}>
      <div className="evc-t2wni8">
        <p className="evc-text nav-projects-title">
          <SiteLink className="evc-text evc-styles-preset-1wicq5s" href="/portfolio">
            Portfolio
          </SiteLink>
        </p>
      </div>
      {PROJECTS.map((item) => (
        <div key={item.href} className={`${item.box}${images ? ' has-divider' : ''}`}>
          <div className={item.text}>
            <p className="evc-text nav-projects-link">
              <SiteLink className="evc-text evc-styles-preset-l0yxrx" href={item.href}>
                {item.label}
              </SiteLink>
            </p>
          </div>
          {images ? (
            <div className={item.image}>
              <CoverImage src="/images/evc-door-icon.png" width={99} height={150} />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function ContactButton() {
  return (
    <div className="evc-sea081-container">
      <SiteLink className="nav-contact evc-VErE4 evc-1qfqhd1 evc-v-1qfqhd1 evc-5hir3h" href="/contact">
        <div className="evc-5poh45">
          <p className="evc-text nav-contact-label">Contact Us</p>
        </div>
      </SiteLink>
    </div>
  );
}
