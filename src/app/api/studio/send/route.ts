import { NextResponse } from 'next/server';
import { getResendConfig } from '@/lib/env';
import { isSenderToken } from '@/lib/staffToken';
import { EMAIL_RE } from '@/lib/validation';

/** Staff-only: sends one batch for the email studio in the marketplace admin. */
interface Message {
  to: string;
  subject: string;
  html: string;
  unsubscribeUrl?: string;
}

export async function POST(request: Request) {
  if (!(await isSenderToken(request))) return NextResponse.json({ error: 'Not allowed.' }, { status: 401 });

  const data = (await request.json().catch(() => ({}))) as { messages?: Message[] };
  const messages = Array.isArray(data.messages) ? data.messages : [];
  if (!messages.length || messages.length > 100 || !messages.every((m) => EMAIL_RE.test(m?.to ?? '') && m.subject && m.html)) {
    return NextResponse.json({ error: 'Send 1 to 100 complete messages at a time.' }, { status: 400 });
  }

  const resend = getResendConfig();
  if (!resend.configured) return NextResponse.json({ error: 'Email is not set up on the website.' }, { status: 503 });

  const response = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: { Authorization: `Bearer ${resend.apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(
      messages.map((m) => ({
        from: resend.fromEmail,
        to: [m.to],
        reply_to: resend.contactToEmail,
        subject: String(m.subject).slice(0, 200),
        html: m.html,
        headers: m.unsubscribeUrl ? { 'List-Unsubscribe': `<${m.unsubscribeUrl}>` } : undefined
      }))
    )
  });
  if (!response.ok) {
    const detail = (await response.text().catch(() => '')).slice(0, 300);
    return NextResponse.json({ error: `The email service refused the batch (${response.status}). ${detail}` }, { status: 502 });
  }
  return NextResponse.json({ sent: messages.length });
}
