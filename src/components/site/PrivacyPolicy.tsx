import type { CSSProperties } from 'react';
import { CONTACT_CHANNELS } from '@/data/site';
import '@/styles/legal.css';

// Drafted from what the site and marketplace collect. EVC should have it reviewed by a lawyer.
const SECTIONS: { title: string; body: string }[] = [
  { title: 'Who we are', body: 'Experience Vision Creations (EVC) runs evcng.com and marketplace.evcng.com. This policy explains what personal information we collect through them and what we do with it.' },
  { title: 'What we collect', body: 'What you type into our forms: your name, email address, phone number, message, and the estate or service you ask about. Realtor applications also include your city and experience. On the marketplace, we also collect account details, contact and address details, the plots you order and records of payment.' },
  { title: 'Why we use it', body: 'To reply to you, arrange inspections, process applications and orders, keep our records, send the newsletter if you subscribe, and meet our legal obligations.' },
  { title: 'Who sees it', body: 'EVC staff who handle your request, and the service providers that run our website, database, email and payments, including Vercel, Supabase, Resend and Paystack. Some of them store data outside Nigeria. We do not sell your personal information. We may disclose it where the law requires.' },
  { title: 'Cookies and browser storage', body: 'Your browser stores your display choices, such as light or dark theme. The marketplace also stores what you need to sign in and keep a cart. Embedded maps are provided by Google, which may set its own cookies.' },
  { title: 'How long we keep it', body: 'For as long as we need it for the purpose you gave it, and for as long as the law requires us to keep records of transactions.' },
  { title: 'Your rights', body: 'Under the Nigeria Data Protection Act 2023 you may ask to see your information, correct it, delete it, restrict or object to its use, receive a copy, or withdraw consent. You may also complain to the Nigeria Data Protection Commission.' },
  { title: 'Contact', body: `For any privacy request, email ${CONTACT_CHANNELS.email}.` }
];

export function PrivacyPolicy() {
  return (
    <div className="legal legal-policy" id="privacy-policy">
      <article>
        <h2 className="legal-policy-title">Privacy Policy</h2>
        <div className="legal-stack">
        {SECTIONS.map((section, i) => (
          <section key={section.title} style={{ '--i': Math.min(i, 4) } as CSSProperties}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        </div>
      </article>
    </div>
  );
}
