import { NextResponse } from 'next/server';
import { buildSuiteCorsHeaders, getEcosystemConfig, SECURITY_HEADERS } from '@/lib/ecosystem';
import { apiJson } from '@/lib/validation';

export async function OPTIONS(request: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: { ...SECURITY_HEADERS, ...buildSuiteCorsHeaders(request), Allow: 'GET, HEAD, OPTIONS' }
  });
}

export async function HEAD(request: Request) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      ...SECURITY_HEADERS,
      ...buildSuiteCorsHeaders(request),
      'Content-Type': 'application/json; charset=utf-8'
    }
  });
}

export async function GET(request: Request) {
  return apiJson({ ok: true, ...getEcosystemConfig() }, 200, buildSuiteCorsHeaders(request));
}
