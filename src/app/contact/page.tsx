import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { ContactDesk } from '@/components/site/ContactDesk';
import { GetTheLatestGist2 } from '@/sections/buy-land/GetTheLatestGist2';
import '@/styles/pages/buy-land.css';

export const metadata = pageMetadata({
  path: '/contact',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export default function ContactPage() {
  return (
    <PageShell className="evc-vW8YW evc-1qk250e">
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
      <ContactDesk />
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
