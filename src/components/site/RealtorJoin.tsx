'use client';

import { useState, type FormEvent } from 'react';
import { estate } from '@/data/properties';
import { CONTACT_CHANNELS } from '@/data/site';
import { submitForm } from '@/lib/submit';
import '@/styles/realtor.css';

const ESTATES = [
  { slug: 'grandville', image: '/images/estates/grandville/cover.jpg' },
  { slug: 'capital-gardens', image: '/images/estates/capital-gardens/gate-house.jpg' },
  { slug: 'eden-crest', image: '/images/estates/eden-crest/gate.jpg' },
  { slug: 'broadway-residentials', image: '/images/estates/broadway/two-bedroom.jpg' }
].map(({ slug, image }) => ({ name: estate(slug).name, place: estate(slug).shortLocation, href: `/${slug}`, image }));

const PATH = [
  { title: 'Apply', body: 'Send the short form on this page. It takes about two minutes.' },
  { title: 'Talk with us', body: 'Someone from EVC contacts you about your experience and where you work.' },
  { title: 'Agree terms', body: 'Read the commission and conditions in writing before you sell anything.' },
  { title: 'Sell', body: 'Take buyers through our estates and book them on a free site inspection.' }
];

const QUESTIONS = [
  { q: 'Do I need real estate experience?', a: 'No. Tell us what you have done before, including other kinds of sales.' },
  { q: 'What is the commission?', a: 'Ask when we contact you. Get the rate and the payment terms in writing before you start.' },
  { q: 'Where can I work from?', a: 'Our offices are in Ilorin and Ibadan. Tell us your city on the form.' },
  { q: 'Who can apply?', a: 'Anyone aged 18 or older.' }
];

export function RealtorJoin() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading') return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    setStatus('loading');
    try {
      await submitForm('/api/contact', {
        Name: field('name'),
        Email: field('email'),
        Message: ['Realtor application', `Phone: ${field('phone')}`, `City: ${field('city')}`, `Experience: ${field('experience')}`, '', field('about') || 'No note'].join('\n'),
        source: 'realtor-application'
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="rj">
      <section className="rj-hero">
        <div>
          <h1>
            Sell land with <em>EVC.</em>
          </h1>
          <p>Introduce buyers to our estates in Abuja, Kwara, Oyo and beyond. Apply to join as a realtor.</p>
          <a className="rj-cta" href="#apply">Apply now</a>
        </div>
        <img src="/images/estates/grandville/semi.jpg" alt="Semi-detached homes design at Grandville Estate" />
      </section>

      <section>
        <h2>What you will be selling</h2>
        <ul className="rj-estates">
          {ESTATES.map((estate) => (
            <li key={estate.name}>
              <a href={estate.href}>
                <img src={estate.image} alt="" loading="lazy" />
                <strong>{estate.name}</strong>
                <span>{estate.place}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>From application to first client</h2>
        <ol className="rj-path">
          {PATH.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rj-apply" id="apply">
        <div>
          <h2>Before you apply</h2>
          {QUESTIONS.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        {status === 'success' ? (
          <div className="rj-form" role="status">
            <h2>Application sent.</h2>
            <p>Thank you. We will contact you using the details you gave.</p>
          </div>
        ) : (
          <form className="rj-form" onSubmit={onSubmit}>
            <h2>Your application</h2>
            <label>Full name<input name="name" autoComplete="name" required /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>City<input name="city" autoComplete="address-level2" required /></label>
            <label>
              Sales experience
              <select name="experience">
                <option>None yet</option>
                <option>Under 2 years</option>
                <option>2 years or more</option>
              </select>
            </label>
            <label>Anything else (optional)<textarea name="about" rows={3} /></label>
            <p className="rj-note">
              We use these details to handle your application. See our <a href="/privacy-policy#privacy-policy">Privacy Policy</a>.
            </p>
            {status === 'error' ? (
              <p className="rj-note" role="alert">Your application did not send. Try again, or email {CONTACT_CHANNELS.email}.</p>
            ) : null}
            <button type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send application'}</button>
          </form>
        )}
      </section>
    </div>
  );
}
