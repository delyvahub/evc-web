import { ECOSYSTEM_URL, MARKETPLACE_URL, officeAddress, OFFICES, CONTACT_CHANNELS } from '@/data/site';
import { NewsletterForm } from './NewsletterForm';
import { SiteLink } from './SiteLink';

const SOCIALS = [
  ['Instagram','https://www.instagram.com/evc_ng/'],
  ['X','https://x.com/evcnigeria'],
  ['LinkedIn','https://www.linkedin.com/company/evc-nigeria/'],
  ['YouTube','https://www.youtube.com/@evcnigeria'],
  ['Facebook','https://www.facebook.com/evcnigeria'],
  ['TikTok','https://www.tiktok.com/@evcnigeria']
];

/** The same footer as the EVC marketplace. One responsive block serves every breakpoint variant. */
export function SiteFooter(_props: { layout: 'desktop' | 'tablet' | 'phone' }) {
  return (
    <footer className="ft">
      <div className="ft-wrap">
        {/* Hidden on pages that already have the sign-up section (see footer.css). */}
        <div className="ft-news">
          <div>
            <span className="ft-kicker">Stay ahead with EVC</span>
            <h3>Verified Land &amp; Master-Planned Communities Across Nigeria</h3>
            <p>Subscribe to project launch alerts, upcoming phase releases, and verified title updates delivered straight to your inbox.</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="ft-grid">
          <div className="ft-brand">
            <SiteLink href="/" aria-label="EVC home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/evc-logo-dark.png" alt="EVC Nig. Ltd" width={144} height={54} loading="lazy" />
            </SiteLink>
            <p>We are a company that specializes in building construction and passionate about bringing designs to live.</p>
          </div>
        <div>
          <h4>Portfolio</h4>
          <ul>
            <li><SiteLink href="/buy-land">Buy Land</SiteLink></li>
            <li><SiteLink href="/build-projects">Build Projects</SiteLink></li>
            <li><SiteLink href="/investment">Investment</SiteLink></li>
          </ul>
        </div>
        <div>
          <h4>EVC</h4>
          <ul>
            <li><SiteLink href="/why-us">Why EVC</SiteLink></li>
            <li><SiteLink href={MARKETPLACE_URL}>Marketplace</SiteLink></li>
            <li><SiteLink href={ECOSYSTEM_URL}>EVC Ecosystem</SiteLink></li>
            <li><SiteLink href="/evc-blog">Blog</SiteLink></li>
            <li><SiteLink href="/book-inspection">Book Inspection</SiteLink></li>
          </ul>
        </div>
          <div className="ft-touch">
            <h4>Get in Touch</h4>
            <div className="ft-offices">
              <div>
                <strong>Ilorin office</strong>
                <p>{officeAddress(OFFICES.ilorin)}</p>
              </div>
              <div>
                <strong>Ibadan office</strong>
                <p>Plot 11, Oluyoro Avenue, Off Awolowo Rd, Bodija, Ibadan, Oyo State.</p>
              </div>
            </div>
            <div className="ft-contact">
              <a href={CONTACT_CHANNELS.phoneHref}>+234 708 293 8870</a>
              <a href={CONTACT_CHANNELS.emailHref}>{CONTACT_CHANNELS.email}</a>
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <div className="ft-social">
            <span>Follow us:</span>
            {SOCIALS.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            ))}
          </div>
          <p>&copy; 2026 EVC Nig. Ltd. All rights reserved.</p>
          <SiteLink className="ft-legal" href="/privacy-policy">
            Privacy Policy, Terms &amp; Conditions
          </SiteLink>
        </div>
      </div>
    </footer>
  );
}
