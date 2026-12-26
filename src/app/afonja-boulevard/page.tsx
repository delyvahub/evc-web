import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfOIn3 } from '@/sections/afonja-boulevard/COfOIn3';
import { OtherTrendingProperties } from '@/sections/afonja-boulevard/OtherTrendingProperties';
import '@/styles/pages/afonja-boulevard.css';

export const metadata = pageMetadata({
  path: '/afonja-boulevard',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function AfonjaBoulevardPage() {
  return (
    <PageShell className="evc-ROMrC evc-u1NDz evc-ltaj9u" background="var(--bg-d2e8c8, var(--token-d6c6c240-81d1-457a-acc7-2c9ba215693c, rgb(210, 232, 200)))">
      <div className="ssr-variant hidden-140t1n1 hidden-fd8f64">
        <EnterOnLoad
          className="evc-1tvyao6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1p16enn hidden-fd8f64 hidden-ltaj9u">
        <EnterOnLoad
          className="evc-1tvyao6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1p16enn hidden-140t1n1 hidden-ltaj9u">
        <EnterOnLoad
          className="evc-1tvyao6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <COfOIn3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-140t1n1 hidden-fd8f64">
        <div className="evc-xwk7pc-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-1p16enn hidden-fd8f64 hidden-ltaj9u">
        <div className="evc-xwk7pc-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-1p16enn hidden-140t1n1 hidden-ltaj9u">
        <div className="evc-xwk7pc-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
