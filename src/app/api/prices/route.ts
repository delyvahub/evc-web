import { NextResponse } from 'next/server';
import { PROPERTIES } from '@/data/properties';

export const dynamic = 'force-static';

/** Public price list. The marketplace reads it, so prices are edited only in data/properties.ts. */
export function GET() {
  const estates = PROPERTIES.filter((p) => p.paymentPlanGroups).map((p) => ({
    slug: p.slug,
    groups: p.paymentPlanGroups!.map(({ label, items }) => ({ label, items }))
  }));
  return NextResponse.json({ estates });
}
