import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { LegalTerms } from '@/components/site/LegalTerms';
import { PrivacyPolicy } from '@/components/site/PrivacyPolicy';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { GetTheLatestGist2 } from '@/sections/privacy-policy/GetTheLatestGist2';
import '@/styles/pages/privacy-policy.css';

export const metadata = pageMetadata({
  path: '/privacy-policy',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function PrivacyPolicyPage() {
  return (
    <PageShell className="evc-xxzzF evc-10xv86z" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-1gevu6f">
        <div className="evc-ca4wjc-container" />
      </div>
      <div className="ssr-variant hidden-10xv86z hidden-1919alp hidden-1p9e3wr">
        <div className="evc-ca4wjc-container" />
      </div>
      <div className="evc-1dz0h89-container" />
      <div className="ssr-variant hidden-1gevu6f">
        <EnterOnLoad
          className="evc-1k82lkj-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1919alp">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-10xv86z hidden-1p9e3wr">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-10xv86z hidden-1919alp hidden-1p9e3wr">
        <EnterOnLoad
          className="evc-1k82lkj-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <div className="evc-rbgjhe-container hidden-10xv86z hidden-1p9e3wr hidden-1919alp" />
      <LegalTerms />
      <PrivacyPolicy />
      <GetTheLatestGist2 />
      <div className="ssr-variant hidden-1gevu6f hidden-1919alp">
        <div className="evc-1jwmr4d-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-10xv86z hidden-1919alp hidden-1p9e3wr">
        <div className="evc-1jwmr4d-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
      <div className="ssr-variant hidden-1gevu6f hidden-10xv86z hidden-1p9e3wr">
        <div className="evc-1jwmr4d-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
