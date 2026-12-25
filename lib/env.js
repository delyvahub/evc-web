const fs = require('fs');
const path = require('path');

function parseEnvContent(content) {
  const parsed = {};
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    parsed[key] = val;
  }
  return parsed;
}

function loadEnv(rootDir = path.resolve(__dirname, '..')) {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return {};
  const parsed = parseEnvContent(fs.readFileSync(envPath, 'utf8'));
  for (const [key, val] of Object.entries(parsed)) {
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
  return parsed;
}

function getSupabaseConfig(env = process.env) {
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

function getResendConfig(env = process.env) {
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

module.exports = {
  parseEnvContent,
  loadEnv,
  getSupabaseConfig,
  getResendConfig
};
