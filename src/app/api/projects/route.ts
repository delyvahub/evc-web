import { NextResponse } from 'next/server';
import { buildSuiteCorsHeaders, SECURITY_HEADERS } from '@/lib/ecosystem';
import { fetchSharedProjects } from '@/lib/integrations';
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
  const catalog = await fetchSharedProjects();
  return apiJson({ ok: true, ...catalog }, 200, buildSuiteCorsHeaders(request));
}
