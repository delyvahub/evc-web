import { getResendConfig, getSupabaseConfig, type EnvRecord } from './env';

export interface EvcWebProjectSummary {
  slug: string;
  name: string;
  path: string;
}

export const EVC_WEB_PROJECTS: readonly EvcWebProjectSummary[] = [
  { slug: 'capital-gardens', name: 'Capital Gardens', path: '/capital-gardens' },
  { slug: 'grandville', name: 'Grandville Estate', path: '/grandville' },
  { slug: 'broadway-residentials', name: 'Broadway Residentials', path: '/broadway-residentials' },
  { slug: 'eden-crest', name: 'Eden Crest', path: '/eden-crest' },
  { slug: 'riyadh-golf-city', name: 'Riyadh Golf City', path: '/riyadh-golf-city' },
  { slug: 'riyadh-tech-city', name: 'Riyadh Tech City', path: '/riyadh-tech-city' },
  { slug: 'the-providence', name: 'The Providence', path: '/the-providence' },
  { slug: 'almond-garden', name: 'Almond Garden', path: '/almond-garden' },
  { slug: 'the-castle', name: 'The Castle', path: '/the-castle' },
  { slug: 'afonja-boulevard', name: 'Afonja Boulevard', path: '/afonja-boulevard' },
  { slug: 'moniya', name: 'Moniya', path: '/moniya' },
  { slug: 'alabata', name: 'Alabata', path: '/alabata' },
  { slug: 'idera-farm-city', name: 'Idera Farm City', path: '/idera-farm-city' },
  { slug: 'omu-epe', name: 'Omu Epe', path: '/omu-epe' },
  { slug: 'vision-smart-city', name: 'Vision Smart City', path: '/vision-smart-city' }
] as const;

export const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self)',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups'
};

function trimSlash(url: string | undefined): string {
  return String(url || '').trim().replace(/\/+$/, '');
}

export function getEcosystemConfig(env: EnvRecord = process.env) {
  const webUrl = trimSlash(env.EVC_WEB_URL || 'https://www.evcng.com');
  const erpUrl = trimSlash(env.EVC_ERP_URL || 'https://workspace.evcng.com');
  const portalUrl = trimSlash(env.EVC_PORTAL_URL || `${erpUrl}/portal`);
  const marketplaceUrl = trimSlash(env.EVC_MARKETPLACE_URL || 'https://marketplace.evcng.com');
  const supa = getSupabaseConfig(env);
  const resend = getResendConfig(env);

  return {
    suite: 'Experience Vision Creations (EVC)',
    apps: {
      web: { id: 'evc-web', name: 'EVC Web', url: webUrl },
      clientPortal: { id: 'evc-client-portal', name: 'EVC Client Portal', url: portalUrl },
      erp: { id: 'evc-erp', name: 'EVC ERP', url: erpUrl },
      marketplace: { id: 'evc-marketplace', name: 'EVC Marketplace', url: marketplaceUrl }
    },
    sharedBackend: {
      supabaseProjectId: supa.projectId || 'unuhnhknczcgxqaekzrh',
      supabaseConfigured: supa.configured,
      resendConfigured: resend.configured
    },
    endpoints: {
      health: `${webUrl}/api/health`,
      ecosystem: `${webUrl}/api/ecosystem`,
      projects: `${webUrl}/api/projects`,
      contact: `${webUrl}/api/contact`,
      newsletter: `${webUrl}/api/newsletter`
    }
  };
}

function normalizeOrigin(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function getAllowedSuiteOrigins(env: EnvRecord = process.env): Set<string> {
  const eco = getEcosystemConfig(env);
  const defaults = [
    eco.apps.web.url,
    'https://evcng.com',
    eco.apps.clientPortal.url,
    eco.apps.erp.url,
    eco.apps.marketplace.url,
    'http://localhost:3000',
    'http://localhost:4173',
    'http://localhost:5173',
    'http://localhost:8080',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:4173',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:8080'
  ];
  const extra = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return new Set(
    [...defaults, ...extra]
      .map(normalizeOrigin)
      .filter((o): o is string => Boolean(o))
  );
}

export function buildSuiteCorsHeaders(request: Request, env: EnvRecord = process.env): Record<string, string> {
  const origin = normalizeOrigin(request.headers.get('origin'));
  const allowed = getAllowedSuiteOrigins(env);
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, apikey, x-evc-source',
    Vary: 'Origin'
  };
  if (origin && allowed.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}
