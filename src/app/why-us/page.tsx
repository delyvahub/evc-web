import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { GetTheLatestGist2 } from '@/sections/why-us/GetTheLatestGist2';
import { MakingRealtyDreamsA2 } from '@/sections/why-us/MakingRealtyDreamsA2';
import { StartYourRealEstate } from '@/sections/why-us/StartYourRealEstate';
import { TrustedByLuxuryOwners } from '@/sections/why-us/TrustedByLuxuryOwners';
import '@/styles/pages/why-us.css';

export const metadata = pageMetadata({
  path: '/why-us',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function WhyUsPage() {
  return (
    <PageShell className="evc-nxA5E evc-PRYK9 evc-1wo6k7z" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-xjpu9e">
        <EnterOnLoad
          className="evc-utobpf-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-4ry1gz">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8 hidden-4ry1gz">
        <EnterOnLoad
          className="evc-utobpf-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <MakingRealtyDreamsA2 />
      <StartYourRealEstate />
      <TrustedByLuxuryOwners />
      <GetTheLatestGist2 />
      <div className="evc-17cliwo-container">
        <div className="ssr-variant hidden-xjpu9e hidden-4ry1gz">
          <SiteFooter layout="desktop" />
        </div>
        <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8 hidden-4ry1gz">
          <SiteFooter layout="phone" />
        </div>
        <div className="ssr-variant hidden-1wo6k7z hidden-6idaw8 hidden-xjpu9e">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
