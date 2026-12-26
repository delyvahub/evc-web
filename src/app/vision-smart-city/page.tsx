import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfO3 } from '@/sections/vision-smart-city/COfO3';
import { OtherTrendingProperties } from '@/sections/vision-smart-city/OtherTrendingProperties';
import '@/styles/pages/vision-smart-city.css';

export const metadata = pageMetadata({
  path: '/vision-smart-city',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function VisionSmartCityPage() {
  return (
    <PageShell className="evc-BstX1 evc-u1NDz evc-17326pw" background="var(--bg-dce4ea, var(--token-7df4512d-fde4-4dc3-8272-5a2dba68f2c7, rgb(220, 228, 234)))">
      <div className="ssr-variant hidden-1rjm8xe hidden-1rs4xjl">
        <EnterOnLoad
          className="evc-1sa0nz3-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1vb9x0f hidden-17326pw hidden-1rs4xjl">
        <EnterOnLoad
          className="evc-1sa0nz3-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1rjm8xe hidden-1vb9x0f hidden-17326pw">
        <EnterOnLoad
          className="evc-1sa0nz3-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <COfO3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-1rjm8xe hidden-1rs4xjl">
        <div className="evc-1ksk7pp-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-1vb9x0f hidden-17326pw hidden-1rs4xjl">
        <div className="evc-1ksk7pp-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
      <div className="ssr-variant hidden-1rjm8xe hidden-1vb9x0f hidden-17326pw">
        <div className="evc-1ksk7pp-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
