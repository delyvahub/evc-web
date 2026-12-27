'use client';

import { CONTACT_CHANNELS, OFFICES as OFFICES_DATA, officeAddress } from '@/data/site';

import { useState, type FormEvent } from 'react';
import { submitForm } from '@/lib/submit';

const CHANNELS = [
  { label: 'WhatsApp', value: CONTACT_CHANNELS.whatsappNumber, note: 'Fastest reply', href: CONTACT_CHANNELS.whatsappHref },
  { label: 'Call', value: CONTACT_CHANNELS.phoneNumber, note: 'Monday to Friday', href: CONTACT_CHANNELS.phoneHref },
  { label: 'Email', value: CONTACT_CHANNELS.email, note: 'For documents and details', href: CONTACT_CHANNELS.emailHref }
];

const TOPICS = ['Buy land', 'Book an inspection', 'Invest', 'Something else'];

const STEPS = ['Topic', 'Your details', 'Message'];

const OFFICES = [
  { city: 'Ilorin', address: officeAddress(OFFICES_DATA.ilorin), map: OFFICES_DATA.ilorin.map },
  { city: 'Ibadan', address: officeAddress(OFFICES_DATA.ibadan), map: 'Oluyoro Avenue, Bodija, Ibadan' }
];

export function ContactDesk() {
  const [topic, setTopic] = useState(TOPICS[0]!);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [office, setOffice] = useState(0);
  const current = OFFICES[office]!;
  const [step, setStep] = useState(0);
  const last = step === STEPS.length - 1;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading') return;
    const form = event.currentTarget;
    // Only the step on screen is checked, so a hidden field never blocks the button silently.
    const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(`[data-step="${step}"] :is(input, textarea)`);
    if (![...fields].every((el) => el.reportValidity())) return;
    if (!last) {
      setStep(step + 1);
      return;
    }
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    setStatus('loading');
    try {
      await submitForm('/api/contact', {
        Name: field('name'),
        Email: field('email'),
        Message: [`Topic: ${topic}`, `Phone: ${field('phone') || 'not given'}`, '', field('message')].join('\n'),
        source: 'contact'
      });
      setStatus('success');
      setStep(0);
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="desk">
      <section className="desk-top">
        <div className="desk-intro">
          <h1>
            Talk to <em>EVC.</em>
          </h1>
          <p className="desk-lead">Ask about a plot, book a site visit, or plan an investment. A person on our team will answer.</p>
          <ul className="desk-channels">
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a href={channel.href} {...(channel.href.startsWith('https') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  <span className="desk-channel-label">{channel.label}</span>
                  <span className="desk-channel-value">{channel.value}</span>
                  <span className="desk-channel-note">{channel.note}</span>
                  <span className="desk-arrow" aria-hidden>
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="desk-door">
          {status === 'success' ? (
            <div className="desk-done" role="status">
              <h2>Message sent.</h2>
              <p>Thank you. We will reply to the email address you gave.</p>
              <button type="button" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h2>Send a message</h2>
              <ol className="desk-steps">
                {STEPS.map((name, i) => (
                  <li key={name} data-done={i <= step || undefined} aria-current={i === step ? 'step' : undefined}>
                    {name}
                  </li>
                ))}
              </ol>
              <div className="desk-step" data-step="0" hidden={step !== 0}>
                <fieldset>
                  <legend>What is it about?</legend>
                  {TOPICS.map((item) => (
                    <label key={item} className="desk-topic">
                      <input type="radio" name="topic" checked={topic === item} onChange={() => setTopic(item)} />
                      <span>{item}</span>
                    </label>
                  ))}
                </fieldset>
              </div>
              <div className="desk-step" data-step="1" hidden={step !== 1}>
                <div className="desk-row">
                  <label>
                    Name
                    <input name="name" autoComplete="name" required />
                  </label>
                  <label>
                    Phone (optional)
                    <input name="phone" type="tel" autoComplete="tel" />
                  </label>
                </div>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" required />
                </label>
              </div>
              <div className="desk-step" data-step="2" hidden={step !== 2}>
                <label>
                  Message
                  <textarea name="message" rows={4} required />
                </label>
              </div>
              {status === 'error' ? (
                <p className="desk-error" role="alert">
                  Your message did not send. Try again, or email contact@evcng.com.
                </p>
              ) : null}
              <div className="desk-nav">
                {step > 0 ? (
                  <button type="button" className="desk-back" onClick={() => setStep(step - 1)}>
                    Back
                  </button>
                ) : null}
                <button type="submit" disabled={status === 'loading'}>
                  {!last ? 'Continue' : status === 'loading' ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="desk-visit">
        <div className="desk-offices">
          <h2>Visit an office</h2>
          {OFFICES.map((item, i) => (
            <button key={item.city} type="button" aria-pressed={i === office} onClick={() => setOffice(i)}>
              <strong>{item.city}</strong>
              <span>{item.address}</span>
            </button>
          ))}
        </div>
        <iframe title={`Map of the ${current.city} office`} loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(current.map)}&z=15&output=embed`} />
      </section>

      <section className="desk-join">
        <div>
          <h2>Join our team</h2>
          <p>Help reshape real estate investment with a simpler experience for the modern investor.</p>
        </div>
        <a href="mailto:contact@evcng.com?subject=Open%20positions%20at%20EVC">Ask about open roles</a>
      </section>
    </div>
  );
}
