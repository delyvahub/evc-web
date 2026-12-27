import { getSupabaseConfig } from '@/lib/env';

/** True when the bearer token belongs to a manager or super admin of the marketplace console. */
export async function isSenderToken(request: Request) {
  const token = (request.headers.get('authorization') ?? '').replace(/^Bearer /, '').trim();
  const supabase = getSupabaseConfig();
  if (!token || !supabase.configured) return false;
  const response = await fetch(`${supabase.url}/auth/v1/user`, {
    headers: { apikey: supabase.apiKey, Authorization: `Bearer ${token}` },
    cache: 'no-store'
  });
  if (!response.ok) return false;
  // app_metadata can only be written with the service key, so users cannot grant themselves a role.
  const user = (await response.json()) as { app_metadata?: { role?: string } };
  return ['super_admin', 'store_manager'].includes(user.app_metadata?.role ?? '');
}
