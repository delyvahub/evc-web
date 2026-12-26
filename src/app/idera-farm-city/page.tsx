import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { COfOIn3 } from '@/sections/idera-farm-city/COfOIn3';
import { OtherTrendingProperties } from '@/sections/idera-farm-city/OtherTrendingProperties';
import '@/styles/pages/idera-farm-city.css';

export const metadata = pageMetadata({
  path: '/idera-farm-city',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function IderaFarmCityPage() {
  return (
    <PageShell className="evc-xOFjC evc-u1NDz evc-q5w1n" background="var(--bg-edffc9, var(--token-a4b58359-a581-4cca-89bf-2a6250743ac8, rgb(237, 255, 201)))">
      <div className="ssr-variant hidden-lv3crn hidden-h0olpm">
        <EnterOnLoad
          className="evc-7ni66g-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
        <EnterOnLoad
          className="evc-7ni66g-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1ldo03v hidden-lv3crn hidden-q5w1n">
        <EnterOnLoad
          className="evc-7ni66g-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <COfOIn3 />
      <OtherTrendingProperties />
      <div className="ssr-variant hidden-lv3crn hidden-h0olpm">
        <div className="evc-iq4s4d-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-1ldo03v hidden-h0olpm hidden-q5w1n">
        <div className="evc-iq4s4d-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
      <div className="ssr-variant hidden-1ldo03v hidden-lv3crn hidden-q5w1n">
        <div className="evc-iq4s4d-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
