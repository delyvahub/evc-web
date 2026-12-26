import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { BuildLuxuryProjectsWith } from '@/sections/build-projects/BuildLuxuryProjectsWith';
import { BuildLuxuryProjectsWith2 } from '@/sections/build-projects/BuildLuxuryProjectsWith2';
import { GetTheLatestGist2 } from '@/sections/build-projects/GetTheLatestGist2';
import { Media } from '@/sections/build-projects/Media';
import { OtherTrendingProperties } from '@/sections/build-projects/OtherTrendingProperties';
import '@/styles/pages/build-projects.css';

export const metadata = pageMetadata({
  path: '/build-projects',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function BuildProjectsPage() {
  return (
    <PageShell className="evc-zoz5l evc-sm7g0g" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-1timo5b">
        <EnterOnLoad
          className="evc-7qmp4t-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1wpt6l0">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-1prwtue hidden-sm7g0g">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1prwtue hidden-1wpt6l0 hidden-sm7g0g">
        <EnterOnLoad
          className="evc-7qmp4t-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <Media />
      <BuildLuxuryProjectsWith />
      <BuildLuxuryProjectsWith2 />
      <OtherTrendingProperties />
      <GetTheLatestGist2 />
      <div className="evc-1sdesx0-container">
        <div className="ssr-variant hidden-1timo5b hidden-1wpt6l0">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1prwtue hidden-1wpt6l0 hidden-sm7g0g">
          <SiteFooter layout="phone" />
        </div>
        <div className="ssr-variant hidden-1timo5b hidden-1prwtue hidden-sm7g0g">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
