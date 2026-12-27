/** Emails to people who apply to be a realtor. Wording lives here so every send looks the same. */
export type ApplicantEmail = 'received' | 'interview' | 'offer' | 'declined';

export interface ApplicantDetails {
  when?: string;
  where?: string;
  note?: string;
}

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function applicantEmail(kind: ApplicantEmail, name: string, details: ApplicantDetails = {}) {
  const line = (label: string, value?: string) => (value ? `<p><strong>${label}:</strong> ${escape(value)}</p>` : '');
  const note = details.note ? `<p>${escape(details.note).replace(/\n/g, '<br>')}</p>` : '';
  const copy = {
    received: {
      subject: 'We have your EVC realtor application',
      body: '<p>Thank you for applying to sell with Experience Vision Creations. Your application has been received.</p><p>Someone from our team will contact you.</p>'
    },
    interview: {
      subject: 'Interview invitation: EVC realtor application',
      body: `<p>We would like to meet you about your realtor application.</p>${line('Date and time', details.when)}${line('Where', details.where)}${note}<p>Reply to this email to confirm, or to ask for another time.</p>`
    },
    offer: {
      subject: 'You are in: welcome to EVC as a realtor',
      body: `<p>Your realtor application has been successful.</p>${line('Start date', details.when)}${line('Where', details.where)}${note}<p>Please reply to this email to accept. Commission and conditions will be agreed with you in writing before you sell.</p>`
    },
    declined: {
      subject: 'Your EVC realtor application',
      body: `<p>Thank you for your interest in selling with EVC. We will not be taking your application further at this time.</p>${note}<p>We wish you well.</p>`
    }
  }[kind];
  // The acknowledgement goes to whatever address was typed, so it carries no text from the form.
  const greeting = kind === 'received' || !name ? 'Hello,' : `Hello ${escape(name)},`;
  return { subject: copy.subject, html: `<p>${greeting}</p>${copy.body}<p>Experience Vision Creations<br><a href="https://www.evcng.com">www.evcng.com</a></p>` };
}
