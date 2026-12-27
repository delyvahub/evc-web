import { Fragment, type CSSProperties } from 'react';
import { CONTACT_CHANNELS } from '@/data/site';
import '@/styles/legal.css';

// Legal wording is EVC's own and is kept word for word. Change the layout here, not the text.
const SECTIONS: { id: string; title: string; body: string }[] = [
  { id: 'acceptance', title: 'Acceptance of Terms', body: 'By accessing and using our website, you agree to be bound by these Terms of Use, as well as our Privacy Policy, which is incorporated herein by reference.' },
  { id: 'intellectual-property', title: 'Intellectual Property', body: 'All content and materials on our website, including but not limited to text, graphics, logos, images, and software, are the property of Experience Vision Creations (EVC) and are protected by intellectual property laws. You may not reproduce, modify, distribute, or sell any content or materials on our website without our prior written consent.' },
  { id: 'age', title: 'Age Restriction', body: 'Our website and services are directed to people from the ages of 18 and above. You are only permitted to use the Services if you are aged 18 or older. We do not knowingly engage people younger than the age of 18.' },
  { id: 'liability', title: 'Limitation of Liability', body: 'Experience Vision Creations (EVC) shall not be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in connection with your use of our website, including but not limited to damages for loss of profits, goodwill, data, or other intangible losses.' },
  { id: 'indemnification', title: 'Indemnification', body: "You agree to indemnify and hold Experience Vision Creations (EVC) and its affiliates, officers, directors, employees, and agents harmless from any claim or demand, including reasonable attorneys' fees, made by any third party due to or arising out of your use of our website, your violation of these Terms of Use, or your violation of any third-party rights." },
  { id: 'cookies', title: 'Cookies', body: 'Similar to other websites, we use cookies to recognize you as a user and make our services better. Cookies are small files that we transfer to your computer or mobile device. They help us remember details like your account log-in information, IP addresses, how often you visit, and the date and time of your visits. This allows us to personalize your experience and improve our website.' },
  { id: 'termination', title: 'Termination', body: 'We reserve the right to terminate or suspend your access to our website at anytime, with or without cause, without prior notice or liability.' },
  { id: 'governing-law', title: 'Governing Law', body: 'These Terms of Use shall be governed by and construed in accordance with the laws of Federal Republic Of Nigeria, without giving effect to any principles of conflicts of law.' },
  { id: 'entire-agreement', title: 'Entire Agreement', body: 'These Terms of Use constitute the entire agreement between you and Experience Vision Creations (EVC) regarding your use of our website and supersede any prior agreements between you and Experience Vision Creations (EVC).' }
];

export function LegalTerms() {
  return (
    <div className="legal">
      <header className="legal-head">
        <h1>
          Privacy Policy &amp; <em>Conditions</em>
        </h1>
        <p>Before using our website, please read the following Terms of Use carefully.</p>
      </header>
      <div className="legal-body">
        <nav className="legal-toc" aria-label="On this page">
          <h2>On this page</h2>
          <ul>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <article>
          {SECTIONS.map((s, i) => (
            <Fragment key={s.id}>
              <span id={s.id} className="legal-anchor" />
              <section style={{ '--i': Math.min(i, 4) } as CSSProperties}>
                <h2>{s.title}</h2>
                <p>{s.body}</p>
              </section>
            </Fragment>
          ))}
          <aside className="legal-contact">
            <p>If you have any questions or comments about these Terms of Use, please contact us.</p>
            <a href={CONTACT_CHANNELS.emailHref}>{CONTACT_CHANNELS.email}</a>
          </aside>
        </article>
      </div>
    </div>
  );
}
