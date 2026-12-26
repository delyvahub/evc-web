import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfO3 } from '@/sections/broadway-residentials/COfO3';
import { OtherTrendingProperties } from '@/sections/broadway-residentials/OtherTrendingProperties';
import '@/styles/pages/broadway-residentials.css';

export const metadata = pageMetadata({
  path: '/broadway-residentials',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function BroadwayResidentialsPage() {
  return (
    <PageShell className="evc-wcyV3 evc-u1NDz evc-az4c1j" background="var(--bg-dce4ea, var(--token-7df4512d-fde4-4dc3-8272-5a2dba68f2c7, rgb(220, 228, 234)))">
      <div className="ssr-variant hidden-1nqb9nv hidden-auq9s0">
        <EnterOnLoad
          className="evc-19sdrfo-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-ks9wof hidden-az4c1j hidden-auq9s0">
        <EnterOnLoad
          className="evc-19sdrfo-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
        <EnterOnLoad
          className="evc-19sdrfo-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <COfO3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-1nqb9nv hidden-auq9s0">
        <div className="evc-1owg0up-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-ks9wof hidden-az4c1j hidden-auq9s0">
        <div className="evc-1owg0up-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-1nqb9nv hidden-ks9wof hidden-az4c1j">
        <div className="evc-1owg0up-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
