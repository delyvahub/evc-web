'use client';

import { useState, type FormEvent } from 'react';
import { submitForm } from '@/lib/submit';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm({ stacked }: { stacked?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading') return;
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    if (!EMAIL.test(email)) return setStatus('error');
    setStatus('loading');
    try {
      await submitForm('/api/newsletter', { email, source: window.location.pathname });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <p className="newsletter-success" role="status">
        Confirmed! You&apos;re now on our waitlist.
      </p>
    );
  }

  return (
    <form className={`newsletter-form${stacked ? ' is-stacked' : ''}${status === 'error' ? ' is-error' : ''}`} onSubmit={onSubmit} noValidate>
      <input
        type="email"
        name="email"
        placeholder="Enter your Email"
        aria-label="Email"
        aria-invalid={status === 'error' || undefined}
        autoComplete="email"
        className="v1 evc-custom-input"
        onChange={() => status === 'error' && setStatus('idle')}
      />
      <div>
        <input type="submit" value="Join Luxury Owners" disabled={status === 'loading'} />
      </div>
    </form>
  );
}
