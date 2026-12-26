/**
 * Christmas look, 1 December to 6 January (Lagos time), ported from ACOB ERP and Beverly.
 * NEXT_PUBLIC_SEASONAL_THEME: "off" disables it; "christmas" previews it outside production.
 */
export function isChristmasPeriod(
  date: Date = new Date(),
  override = process.env.NEXT_PUBLIC_SEASONAL_THEME,
  production = process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'
): boolean {
  const mode = override?.trim().toLowerCase();
  if (mode === 'off') return false;
  if (mode === 'christmas' && !production) return true;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', month: 'numeric', day: 'numeric' }).formatToParts(date);
  const pick = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return pick('month') === 12 || (pick('month') === 1 && pick('day') <= 6);
}

/** One greeting per browser per season; January belongs to the previous December. */
export function seasonKey(now: Date = new Date()): string {
  return `evc-season-greeted-${now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear()}`;
}
