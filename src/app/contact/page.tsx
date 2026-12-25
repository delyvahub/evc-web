import { EnterOnLoad } from '@/components/motion/EnterOnLoad';
import { PageShell } from '@/components/site/PageShell';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteNav } from '@/components/site/SiteNav';
import { pageMetadata } from '@/lib/metadata';
import { ContactUs } from '@/sections/contact/ContactUs';
import { GetTheLatestGist } from '@/sections/contact/GetTheLatestGist';
import { JoinOurTeam } from '@/sections/contact/JoinOurTeam';
import '@/styles/pages/contact.css';

export const metadata = pageMetadata({
  path: '/contact',
  title: "Experience Vision Creations",
  description: "Real Estate | Construction | Investment "
});

export const viewport = { width: 1200 };

export default function ContactPage() {
  return (
    <PageShell className="evc-MnqdE evc-1v5p016">
      <EnterOnLoad
        className="evc-115hmd-container"
        from={{ opacity: 0.001, y: -50 }}
        transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 1 }}
      >
        <SiteNav layout="desktop" />
      </EnterOnLoad>
      <ContactUs />
      <JoinOurTeam />
      <GetTheLatestGist />
      <div className="evc-14io7k9-container">
        <SiteFooter layout="desktop" />
      </div>
    </PageShell>
  );
}
