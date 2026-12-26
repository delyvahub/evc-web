import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { NewEstates } from '@/components/site/NewEstates';
import '@/styles/estate.css';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { GetTheLatestGist2 } from '@/sections/buy-land/GetTheLatestGist2';
import { OwnLandedProperties } from '@/sections/buy-land/OwnLandedProperties';
import { SoldOutProjects2 } from '@/sections/buy-land/SoldOutProjects2';
import '@/styles/pages/buy-land.css';

export const metadata = pageMetadata({
  path: '/buy-land',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function BuyLandPage() {
  return (
    <PageShell className="evc-vW8YW evc-2wfKm evc-PRYK9 evc-1qk250e" background="var(--bg-eae8e1, var(--token-f0989dd8-6b42-4981-882e-6f9fe7f602ce, rgb(234, 232, 225)))">
      <div className="ssr-variant hidden-12igxpu">
        <EnterOnLoad
          className="evc-3j42i6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <div className="ssr-variant hidden-1nsfbez">
            <SiteNav layout="desktop" />
          </div>
          <div className="ssr-variant hidden-8vauro hidden-1qk250e">
            <SiteNav layout="tablet" />
          </div>
        </EnterOnLoad>
      </div>
      <div className="ssr-variant hidden-8vauro hidden-1nsfbez hidden-1qk250e">
        <EnterOnLoad
          className="evc-3j42i6-container"
          from={{ opacity: 0.001, y: -50 }}
          transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
        >
          <SiteNav layout="phone" />
        </EnterOnLoad>
      </div>
      <OwnLandedProperties />
      <NewEstates />
      <SoldOutProjects2 />
      <GetTheLatestGist2 />
      <div className="ssr-variant hidden-12igxpu hidden-1nsfbez">
        <div className="evc-1t904ew-container">
          <SiteFooter layout="desktop" />
        </div>
      </div>
      <div className="ssr-variant hidden-8vauro hidden-1nsfbez hidden-1qk250e">
        <div className="evc-1t904ew-container">
          <SiteFooter layout="phone" />
        </div>
      </div>
      <div className="ssr-variant hidden-8vauro hidden-12igxpu hidden-1qk250e">
        <div className="evc-1t904ew-container">
          <SiteFooter layout="tablet" />
        </div>
      </div>
    </PageShell>
  );
}
