import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { NewEstates } from '@/components/site/NewEstates';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { AtEVCWeBelieve } from '@/sections/index/AtEVCWeBelieve';
import { ConnectingYouToPremium3 } from '@/sections/index/ConnectingYouToPremium3';
import { GetTheLatestGist2 } from '@/sections/index/GetTheLatestGist2';
import { RealPeopleRealComments } from '@/sections/index/RealPeopleRealComments';
import { StartYourRealEstate } from '@/sections/index/StartYourRealEstate';
import { TrustedByLuxuryOwners } from '@/sections/index/TrustedByLuxuryOwners';
import { WeMadeTheNews } from '@/sections/index/WeMadeTheNews';
import '@/styles/pages/index.css';

export const metadata = pageMetadata({
  path: '/',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function HomePage() {
  return (
    <PageShell className="evc-gGvVi evc-2wfKm evc-PRYK9 evc-pXeUb evc-hhj99y" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-wcbn0n">
        <div className="evc-1o9t1qo-container" />
      </div>
      <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
        <div className="evc-1o9t1qo-container" />
      </div>
      <div className="evc-1i6only-container" />
      <div className="ssr-variant hidden-wcbn0n hidden-1atk43w">
        <EnterOnLoad
          className="evc-sn36h6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="desktop" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
        <EnterOnLoad
          className="evc-sn36h6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-wcbn0n">
        <EnterOnLoad
          className="evc-sn36h6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="tablet" />
        </EnterOnLoad>
      </div>
      <div className="evc-7ljec-container hidden-hhj99y hidden-6sf1v9 hidden-1atk43w" />
      <ConnectingYouToPremium3 />
      <AtEVCWeBelieve />
      <NewEstates />
      <StartYourRealEstate />
      <TrustedByLuxuryOwners />
      <WeMadeTheNews />
      <RealPeopleRealComments />
      <GetTheLatestGist2 />
      <div className="ssr-variant hidden-wcbn0n hidden-1atk43w">
        <div className="evc-jahjvi-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-1atk43w">
        <div className="evc-jahjvi-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
      <div className="ssr-variant hidden-hhj99y hidden-6sf1v9 hidden-wcbn0n">
        <div className="evc-jahjvi-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
