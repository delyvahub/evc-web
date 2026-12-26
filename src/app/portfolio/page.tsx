import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { NewEstates } from '@/components/site/NewEstates';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { EdenCrest2 } from '@/sections/portfolio/EdenCrest2';
import { EXPLOREOURPORTFOLIO } from '@/sections/portfolio/EXPLOREOURPORTFOLIO';
import { GetTheLatestGist2 } from '@/sections/portfolio/GetTheLatestGist2';
import { StartYourRealEstate } from '@/sections/portfolio/StartYourRealEstate';
import { TrustedByLuxuryOwners } from '@/sections/portfolio/TrustedByLuxuryOwners';
import '@/styles/pages/portfolio.css';

export const metadata = pageMetadata({
  path: '/portfolio',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function PortfolioPage() {
  return (
    <PageShell className="evc-wZRqa evc-PRYK9 evc-2wfKm evc-1a6m6zs" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-1977w0o hidden-7odcpq">
        <EnterOnLoad
          className="evc-uj9tqv-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-7odcpq hidden-1yujlsv hidden-1a6m6zs">
        <EnterOnLoad
          className="evc-uj9tqv-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1977w0o hidden-1yujlsv hidden-1a6m6zs">
        <EnterOnLoad
          className="evc-uj9tqv-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <EXPLOREOURPORTFOLIO />
      <NewEstates />
      <EdenCrest2 />
      <StartYourRealEstate />
      <TrustedByLuxuryOwners />
      <GetTheLatestGist2 />
      <div className="ssr-variant hidden-1977w0o hidden-7odcpq">
        <div className="evc-148tnzx-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-7odcpq hidden-1yujlsv hidden-1a6m6zs">
        <div className="evc-148tnzx-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
      <div className="ssr-variant hidden-1977w0o hidden-1yujlsv hidden-1a6m6zs">
        <div className="evc-148tnzx-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
    </PageShell>
  );
}
