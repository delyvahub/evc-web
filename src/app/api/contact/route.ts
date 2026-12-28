import { NextResponse } from 'next/server';
import { buildSuiteCorsHeaders, SECURITY_HEADERS } from '@/lib/ecosystem';
import { addContactRecord, deliverContactSubmission } from '@/lib/integrations';
import { apiJson, EMAIL_RE, parseRequestPayload } from '@/lib/validation';

// Best effort: each server instance counts on its own. The database holds the one-per-day rule.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  if (times.length >= 3) return true;
  recent.set(ip, [...times, now]);
  return false;
}

export async function OPTIONS(request: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: { ...SECURITY_HEADERS, ...buildSuiteCorsHeaders(request), Allow: 'POST, OPTIONS' }
  });
}

export async function POST(request: Request) {
  const corsHeaders = buildSuiteCorsHeaders(request);
  try {
    const data = await parseRequestPayload(request);
    const source = String(data.source || request.headers.get('x-evc-source') || 'evc-web').trim().slice(0, 50) || 'evc-web';
    const name = String(data.Name || data.name || '').trim();
    const email = String(data.Email || data.email || '').trim();
    const message = String(data.Message || data.message || '').trim();
    const projectSlug = String(data.projectSlug || data.project_slug || '').trim().slice(0, 100);

    if (!email || !EMAIL_RE.test(email)) {
      return apiJson({ ok: false, error: 'Please provide a valid email address.' }, 400, corsHeaders);
    }
    if (!name && !message) {
      return apiJson({ ok: false, error: 'Please provide your name or message.' }, 400, corsHeaders);
    }

    const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0]!.trim() || 'unknown';
    if (source === 'realtor-application' && tooMany(ip)) {
      return apiJson({ ok: false, error: 'Too many applications. Please try again later.' }, 429, corsHeaders);
    }

    const record = addContactRecord({
      id: `contact_${Date.now()}`,
      name: name.slice(0, 200),
      email: email.slice(0, 254),
      message: message.slice(0, 5000),
      source,
      ...(projectSlug ? { projectSlug } : {}),
      receivedAt: new Date().toISOString()
    });

    const delivery = await deliverContactSubmission(record);
    // A booking nobody is told about is a lost visit, so say so instead of confirming it.
    if (source === 'book-inspection' && !delivery.resend.ok && delivery.resend.reason !== 'external_delivery_disabled') {
      console.error('Inspection email failed:', delivery.resend.error ?? delivery.resend.reason);
      return apiJson({ ok: false, error: 'We could not send your booking. Please try again or call us.' }, 502, corsHeaders);
    }
    return apiJson(
      {
        ok: true,
        id: record.id,
        delivery: {
          supabase: Boolean(delivery.supabase?.ok),
          resend: Boolean(delivery.resend?.ok)
        },
        message: 'Thank you for contacting EVC.'
      },
      200,
      corsHeaders
    );
  } catch (err) {
    const statusCode = (err as { statusCode?: number }).statusCode || 400;
    return apiJson(
      { ok: false, error: statusCode === 413 ? 'Payload Too Large' : 'Invalid request body.' },
      statusCode,
      corsHeaders
    );
  }
}
