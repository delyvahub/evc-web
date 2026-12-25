'use client';

import { motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { submitForm } from '@/lib/submit';

const FIELDS = [
  { label: 'First Name', name: 'firstName', type: 'text', placeholder: 'First Name' },
  { label: 'Last Name', name: 'lastName', type: 'text', placeholder: 'Last Name' },
  { label: 'Email', name: 'email', type: 'email', placeholder: 'Email' },
  { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: 'Phone Number' },
  { label: 'Date', name: 'date', type: 'date', placeholder: 'Select Date' },
  { label: 'Time', name: 'time', type: 'time', placeholder: 'Select Time' }
] as const;

const LOCATIONS = ['AFONJA BOULEVARD', 'RIYADH GOLF CITY', 'RIYADH TECH CITY', 'ALMOND GARDENS', 'VISION SMART CITY', 'THE CASTLE'];

export function InspectionForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading') return;
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    setStatus('loading');
    try {
      await submitForm('/api/contact', {
        Name: `${field('firstName')} ${field('lastName')}`,
        Email: field('email'),
        Message: [
          'Inspection Booking Request',
          `Estate/Location: ${field('location')}`,
          `Phone: ${field('phone')}`,
          `Preferred Date: ${field('date')}`,
          `Preferred Time: ${field('time')}`
        ].join('\n'),
        source: 'book-inspection'
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <motion.div className="form-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {status === 'success' ? (
        <div className="success-message" role="status">
          Congratulations! You&apos;ve successfully booked an inspection date. Keep calm, we will get in touch with you as soon as possible.
        </div>
      ) : (
        <form className="form" onSubmit={onSubmit}>
          {FIELDS.map(({ label, ...field }) => (
            <div className="input-group" key={field.name}>
              <label htmlFor={`inspection-${field.name}`}>{label}</label>
              <input id={`inspection-${field.name}`} required {...field} />
            </div>
          ))}
          <div className="input-group">
            <label htmlFor="inspection-location">Location</label>
            <select id="inspection-location" name="location" required defaultValue="">
              <option value="">Select a location</option>
              {LOCATIONS.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </div>
          {status === 'error' ? <p role="alert">Something went wrong. Please try again.</p> : null}
          <button type="submit" className="submit-button" disabled={status === 'loading'}>
            Submit
          </button>
        </form>
      )}
    </motion.div>
  );
}
