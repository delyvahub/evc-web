import { NextResponse } from 'next/server';
import { applicantEmail, type ApplicantEmail } from '@/lib/applicantEmails';
import { getResendConfig, getSupabaseConfig } from '@/lib/env';
import { sendResendEmail } from '@/lib/integrations';
import { EMAIL_RE } from '@/lib/validation';

/** Staff-only: the marketplace admin calls this with the signed-in staff member's access token. */
const SENDER_ROLES = ['super_admin', 'store_manager'];
const KINDS: ApplicantEmail[] = ['interview', 'offer', 'declined'];

async function isStaff(token: string) {
  const supabase = getSupabaseConfig();
  if (!token || !supabase.configured) return false;
  const response = await fetch(`${supabase.url}/auth/v1/user`, {
    headers: { apikey: supabase.apiKey, Authorization: `Bearer ${token}` },
    cache: 'no-store'
  });
  if (!response.ok) return false;
  // app_metadata can only be written with the service key, so users cannot grant themselves a role.
  const user = (await response.json()) as { app_metadata?: { role?: string } };
  return SENDER_ROLES.includes(user.app_metadata?.role ?? '');
}

export async function POST(request: Request) {
  const token = (request.headers.get('authorization') ?? '').replace(/^Bearer /, '').trim();
  if (!(await isStaff(token))) return NextResponse.json({ ok: false, error: 'Not allowed.' }, { status: 401 });

  const data = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const text = (key: string, max: number) => String(data[key] ?? '').trim().slice(0, max);
  const kind = text('kind', 20) as ApplicantEmail;
  const to = text('to', 254);
  if (!KINDS.includes(kind) || !EMAIL_RE.test(to)) {
    return NextResponse.json({ ok: false, error: 'Unknown email type or address.' }, { status: 400 });
  }

  const email = applicantEmail(kind, text('name', 100), { when: text('when', 200), where: text('where', 300), note: text('note', 2000) });
  const result = await sendResendEmail({ to, ...email, replyTo: getResendConfig().contactToEmail });
  return NextResponse.json({ ok: Boolean(result.ok), error: result.error ?? result.reason }, { status: result.ok ? 200 : 502 });
}
