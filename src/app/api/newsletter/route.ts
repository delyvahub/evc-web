import { NextResponse } from 'next/server';
import { buildSuiteCorsHeaders, SECURITY_HEADERS } from '@/lib/ecosystem';
import { addNewsletterRecord, deliverNewsletterSubmission } from '@/lib/integrations';
import { apiJson, EMAIL_RE, parseRequestPayload } from '@/lib/validation';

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
    const email = String(data.email || data.Email || '').trim();
    const userGroup = String(data.userGroup || '').trim();

    if (!email || !EMAIL_RE.test(email)) {
      return apiJson({ ok: false, error: 'Please provide a valid email address.' }, 400, corsHeaders);
    }

    const { entry, duplicate } = addNewsletterRecord({
      id: `sub_${Date.now()}`,
      email: email.slice(0, 254),
      userGroup: userGroup.slice(0, 100),
      source,
      subscribedAt: new Date().toISOString()
    });

    const delivery = await deliverNewsletterSubmission(entry, duplicate);
    return apiJson(
      {
        ok: true,
        id: entry.id,
        duplicate,
        delivery: {
          supabase: Boolean(delivery.supabase?.ok),
          resend: Boolean(delivery.resend?.ok)
        },
        message: 'Confirmed! You are now subscribed to EVC updates.'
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
