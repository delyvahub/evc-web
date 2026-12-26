import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { AtEVCWeBelieve } from '@/sections/404/AtEVCWeBelieve';
import { ConnectingYouToPremium3 } from '@/sections/404/ConnectingYouToPremium3';
import { GetTheLatestGist2 } from '@/sections/404/GetTheLatestGist2';
import { RealPeopleRealComments } from '@/sections/404/RealPeopleRealComments';
import { StartYourRealEstate } from '@/sections/404/StartYourRealEstate';
import { TrustedByLuxuryOwners } from '@/sections/404/TrustedByLuxuryOwners';
import { WeMadeTheNews } from '@/sections/404/WeMadeTheNews';
import '@/styles/pages/404.css';

export const metadata = pageMetadata({
  path: '/404',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment ",
  noindex: true
});

export default function NotFoundPage() {
  return (
    <PageShell className="evc-Z5RTz evc-2wfKm evc-PRYK9 evc-pXeUb evc-1xffu6p" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-19mzv1p">
        <div className="evc-1cg5vsx-container" />
      </div>
      <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
        <div className="evc-1cg5vsx-container" />
      </div>
      <div className="evc-aj3xko-container" />
      <div className="ssr-variant hidden-19mzv1p hidden-ra2zqz">
        <EnterOnLoad
          className="evc-1j2l07f-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
        <EnterOnLoad
          className="evc-1j2l07f-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-19mzv1p hidden-1xffu6p hidden-163vjjg">
        <EnterOnLoad
          className="evc-1j2l07f-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="evc-1e4rptx-container hidden-1xffu6p hidden-163vjjg hidden-ra2zqz" />
      <ConnectingYouToPremium3 />
      <AtEVCWeBelieve />
      <StartYourRealEstate />
      <TrustedByLuxuryOwners />
      <WeMadeTheNews />
      <RealPeopleRealComments />
      <GetTheLatestGist2 />
      <div className="ssr-variant hidden-19mzv1p hidden-ra2zqz">
        <div className="evc-1v2jn01-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-1xffu6p hidden-163vjjg hidden-ra2zqz">
        <div className="evc-1v2jn01-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
      <div className="ssr-variant hidden-19mzv1p hidden-1xffu6p hidden-163vjjg">
        <div className="evc-1v2jn01-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
