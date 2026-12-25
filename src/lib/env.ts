export interface SupabaseConfig {
  configured: boolean;
  url: string;
  apiKey: string;
  projectId: string;
}

export interface ResendConfig {
  configured: boolean;
  apiKey: string;
  fromEmail: string;
  contactToEmail: string;
}

export type EnvRecord = Record<string, string | undefined>;

export function getSupabaseConfig(env: EnvRecord = process.env): SupabaseConfig {
  const url = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const apiKey = (
    env.SUPABASE_SERVICE_ROLE_KEY ||
    env.SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();
  const projectId = (env.SUPABASE_PROJECT_ID || env.VITE_SUPABASE_PROJECT_ID || '').trim();
  return {
    configured: Boolean(url && apiKey),
    url,
    apiKey,
    projectId
  };
}

export function getResendConfig(env: EnvRecord = process.env): ResendConfig {
  const apiKey = (env.RESEND_API_KEY || '').trim();
  const fromEmail = (env.PORTAL_FROM_EMAIL || env.RESEND_FROM_EMAIL || 'EVC <contact@evcng.com>').trim();
  const contactToEmail = (env.EVC_CONTACT_TO_EMAIL || 'contact@evcng.com').trim();
  return {
    configured: Boolean(apiKey && fromEmail),
    apiKey,
    fromEmail,
    contactToEmail
  };
}
