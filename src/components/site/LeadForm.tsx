'use client';

import type { TargetAndTransition, Transition } from 'framer-motion';
import { motion } from 'framer-motion';
import { createContext, useContext, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { submitForm } from '@/lib/submit';

type Status = 'idle' | 'loading' | 'success' | 'error';
const StatusContext = createContext<Status>('idle');

interface LeadFormProps {
  className: string;
  /** Recorded with the enquiry so the team can see which page it came from. */
  source: string;
  from?: TargetAndTransition;
  transition?: Transition;
  children: ReactNode;
}

export function LeadForm({ className, source, from, transition, children }: LeadFormProps) {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading') return;
    const form = event.currentTarget;
    const field = (name: string) => String(new FormData(form).get(name) ?? '').trim();
    setStatus('loading');
    try {
      await submitForm('/api/contact', { Name: field('Name'), Email: field('Email'), Message: field('Message'), source });
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <StatusContext.Provider value={status}>
      <motion.form
        className={className}
        onSubmit={onSubmit}
        onChange={() => status !== 'idle' && status !== 'loading' && setStatus('idle')}
        initial={from ?? false}
        animate={from ? { opacity: 1, y: 0 } : undefined}
        transition={transition}
      >
        {children}
      </motion.form>
    </StatusContext.Provider>
  );
}

interface SubmitButtonProps {
  className: string;
  hoverColor?: string;
  style: CSSProperties;
  children: ReactNode;
}

export function SubmitButton({ className, hoverColor, style, children }: SubmitButtonProps) {
  const status = useContext(StatusContext);
  const message = status === 'success' ? 'Thank you' : status === 'error' ? 'Something went wrong' : null;
  return (
    <button
      type="submit"
      className={`submit-button-fx is-${status} ${className}`}
      disabled={status === 'loading'}
      style={{ ...style, '--submit-hover': hoverColor } as CSSProperties}
    >
      {status === 'loading' ? (
        <span className="submit-spinner" role="status" aria-label="Sending" />
      ) : message ? (
        <span className="submit-message" role="status">
          {message}
        </span>
      ) : (
        children
      )}
    </button>
  );
}
