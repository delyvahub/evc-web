import { NextResponse } from 'next/server';
import { SECURITY_HEADERS } from './ecosystem';

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_BODY_BYTES = 16 * 1024;

export async function parseRequestPayload(request: Request): Promise<Record<string, string>> {
  const raw = await request.text();
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
    throw Object.assign(new Error('Payload Too Large'), { statusCode: 413 });
  }

  const ct = (request.headers.get('content-type') || '').toLowerCase();
  if (ct.includes('application/json')) {
    const parsed = JSON.parse(raw || '{}') as Record<string, unknown>;
    return Object.fromEntries(Object.entries(parsed).map(([k, v]) => [k, String(v ?? '')]));
  }
  if (ct.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(raw).entries());
  }
  if (ct.includes('multipart/form-data')) {
    const boundaryMatch = ct.match(/boundary=([^;]+)/i);
    if (!boundaryMatch || !boundaryMatch[1]) return {};
    const boundary = boundaryMatch[1].trim().replace(/^"|"$/g, '');
    const result: Record<string, string> = {};
    for (const part of raw.split(`--${boundary}`)) {
      const nameMatch = part.match(/name="([^"]+)"/i);
      if (!nameMatch || !nameMatch[1]) continue;
      const splitIdx = part.indexOf('\r\n\r\n');
      if (splitIdx === -1) continue;
      result[nameMatch[1]] = part.slice(splitIdx + 4).replace(/\r\n$/, '');
    }
    return result;
  }

  try {
    const parsed = JSON.parse(raw || '{}') as Record<string, unknown>;
    return Object.fromEntries(Object.entries(parsed).map(([k, v]) => [k, String(v ?? '')]));
  } catch {
    return Object.fromEntries(new URLSearchParams(raw).entries());
  }
}

export function apiJson(payload: unknown, status = 200, extraHeaders: Record<string, string> = {}) {
  return NextResponse.json(payload, {
    status,
    headers: {
      ...SECURITY_HEADERS,
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  });
}
