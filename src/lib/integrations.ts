import fs from 'fs';
import path from 'path';
import { applicantEmail } from './applicantEmails';
import { getResendConfig, getSupabaseConfig, type EnvRecord } from './env';
import { EVC_WEB_PROJECTS, getEcosystemConfig } from './ecosystem';

export interface ContactRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  source: string;
  projectSlug?: string;
  receivedAt: string;
}

export interface NewsletterRecord {
  id: string;
  email: string;
  userGroup: string;
  source: string;
  subscribedAt: string;
}

export interface DeliveryResult {
  ok?: boolean;
  skipped?: boolean;
  reason?: string;
  status?: number;
  id?: string | null;
  error?: string;
}

interface IntegrationOptions {
  env?: EnvRecord;
  fetchImpl?: typeof fetch;
}

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isExternalDeliveryDisabled(env: EnvRecord = process.env): boolean {
  return env.EVC_DISABLE_EXTERNAL_DELIVERY === '1' || env.EVC_DISABLE_EXTERNAL_DELIVERY === 'true';
}

// Local file/memory submission store (used in E2E seeded tests & fallback when EVC_DATA_DIR is set)
const memoryStore: { contacts: ContactRecord[]; newsletters: NewsletterRecord[] } = {
  contacts: [],
  newsletters: []
};

function getDataFilePath(env: EnvRecord = process.env): string | null {
  const dir = (env.EVC_DATA_DIR || '').trim();
  return dir ? path.join(dir, 'submissions.json') : null;
}

function loadStore(filePath: string | null) {
  if (!filePath) return memoryStore;
  try {
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      return {
        contacts: Array.isArray(parsed.contacts) ? (parsed.contacts as ContactRecord[]) : [],
        newsletters: Array.isArray(parsed.newsletters) ? (parsed.newsletters as NewsletterRecord[]) : []
      };
    }
  } catch {
    // Fall back to empty store on corrupt file
  }
  return { contacts: [] as ContactRecord[], newsletters: [] as NewsletterRecord[] };
}

function saveStore(filePath: string | null, data: { contacts: ContactRecord[]; newsletters: NewsletterRecord[] }) {
  if (!filePath) return;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

export function addContactRecord(entry: ContactRecord, env: EnvRecord = process.env): ContactRecord {
  const filePath = getDataFilePath(env);
  const store = loadStore(filePath);
  store.contacts.push(entry);
  if (!filePath) memoryStore.contacts = store.contacts;
  else saveStore(filePath, store);
  return entry;
}

export function addNewsletterRecord(
  entry: NewsletterRecord,
  env: EnvRecord = process.env
): { entry: NewsletterRecord; duplicate: boolean } {
  const filePath = getDataFilePath(env);
  const store = loadStore(filePath);
  const duplicate = store.newsletters.some((x) => x.email.toLowerCase() === entry.email.toLowerCase());
  if (!duplicate) {
    store.newsletters.push(entry);
    if (!filePath) memoryStore.newsletters = store.newsletters;
    else saveStore(filePath, store);
  }
  return { entry, duplicate };
}

export async function persistToSupabase(
  table: string,
  payload: Record<string, unknown>,
  options: IntegrationOptions = {}
): Promise<DeliveryResult> {
  const env = options.env || process.env;
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const supa = getSupabaseConfig(env);

  if (isExternalDeliveryDisabled(env)) {
    return { skipped: true, reason: 'external_delivery_disabled' };
  }
  if (!supa.configured) {
    return { skipped: true, reason: 'supabase_not_configured' };
  }

  try {
    const res = await fetchImpl(`${supa.url}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        apikey: supa.apiKey,
        Authorization: `Bearer ${supa.apiKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      return { ok: false, status: res.status, error: detail.slice(0, 300) };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

export async function sendResendEmail(
  { to, subject, html, replyTo }: { to: string | string[]; subject: string; html: string; replyTo?: string },
  options: IntegrationOptions = {}
): Promise<DeliveryResult> {
  const env = options.env || process.env;
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const resend = getResendConfig(env);

  if (isExternalDeliveryDisabled(env)) {
    return { skipped: true, reason: 'external_delivery_disabled' };
  }
  if (!resend.configured) {
    return { skipped: true, reason: 'resend_not_configured' };
  }

  try {
    const body: Record<string, unknown> = {
      from: resend.fromEmail,
      to: Array.isArray(to) ? to : [to],
      subject,
      html
    };
    if (replyTo) body.reply_to = replyTo;

    const res = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resend.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      return { ok: false, status: res.status, error: detail.slice(0, 300) };
    }
    const data = (await res.json().catch(() => ({}))) as { id?: string };
    return { ok: true, id: data.id || null };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

export async function deliverContactSubmission(record: ContactRecord, options: IntegrationOptions = {}) {
  const env = options.env || process.env;
  const resend = getResendConfig(env);
  const source = record.source || 'evc-web';

  // Saved first: the database refuses a second realtor application from one address on the same day.
  const supabaseResult = await persistToSupabase(
      'web_contact_inquiries',
      {
        name: record.name,
        email: record.email,
        message: record.message,
        source,
        ...(record.projectSlug ? { project_slug: record.projectSlug } : {}),
        received_at: record.receivedAt
      },
      options
  );
  const isApplication = source === 'realtor-application';
  if (isApplication && supabaseResult.status === 409) {
    return { supabase: supabaseResult, resend: { skipped: true, reason: 'already_applied_today' } };
  }

  const adminEmailResult = await sendResendEmail(
      {
        to: resend.contactToEmail,
        replyTo: record.email,
        subject: `${source === 'book-inspection' ? 'New inspection booking' : `New EVC Inquiry (${source})`} from ${record.name || record.email}`,
        html: `
          <h2>New EVC Contact Inquiry</h2>
          <p><strong>Source:</strong> ${escapeHtml(source)}</p>
          ${record.projectSlug ? `<p><strong>Project:</strong> ${escapeHtml(record.projectSlug)}</p>` : ''}
          <p><strong>Name:</strong> ${escapeHtml(record.name || 'Not provided')}</p>
          <p><strong>Email:</strong> ${escapeHtml(record.email)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(record.message).replace(/\n/g, '<br>')}</p>
          <hr>
          <p style="color:#666;font-size:12px;">Received: ${escapeHtml(record.receivedAt)}</p>
        `
      },
      options
  );

  // Realtor applicants also get an acknowledgement, only for an application that was saved.
  if (isApplication && supabaseResult.ok) {
    await sendResendEmail({ to: record.email, ...applicantEmail('received', ''), replyTo: resend.contactToEmail }, options);
  }

  return { supabase: supabaseResult, resend: adminEmailResult };
}

export async function deliverNewsletterSubmission(
  record: NewsletterRecord,
  duplicate = false,
  options: IntegrationOptions = {}
): Promise<{ supabase: DeliveryResult; resend: DeliveryResult }> {
  const source = record.source || 'evc-web';
  const [supabaseResult, emailResult] = await Promise.all([
    persistToSupabase(
      'web_newsletter_subscribers',
      {
        email: record.email,
        user_group: record.userGroup || 'luxury-owners',
        source,
        subscribed_at: record.subscribedAt
      },
      options
    ),
    duplicate
      ? Promise.resolve<DeliveryResult>({ skipped: true, reason: 'duplicate_subscriber' })
      : sendResendEmail(
          {
            to: record.email,
            subject: 'Welcome to Experience Vision Creations (EVC) Updates',
            html: `
              <h2>You're on the EVC List!</h2>
              <p>Thank you for subscribing to Experience Vision Creations (EVC) land updates, exclusive offers, and project highlights.</p>
              <p>Explore our latest properties anytime at <a href="https://www.evcng.com/portfolio">www.evcng.com</a>.</p>
            `
          },
          options
        )
  ]);

  return { supabase: supabaseResult, resend: emailResult };
}

export async function fetchSharedProjects(options: IntegrationOptions = {}) {
  const env = options.env || process.env;
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const supa = getSupabaseConfig(env);
  const eco = getEcosystemConfig(env);

  const webProjects = EVC_WEB_PROJECTS.map((p) => ({
    ...p,
    webUrl: `${eco.apps.web.url}${p.path}`,
    marketplaceUrl: eco.apps.marketplace.url,
    portalUrl: eco.apps.clientPortal.url
  }));

  if (isExternalDeliveryDisabled(env) || !supa.configured) {
    return {
      source: 'local-catalog',
      liveSynced: false,
      projects: webProjects,
      portalProjects: [] as unknown[]
    };
  }

  try {
    const res = await fetchImpl(
      `${supa.url}/rest/v1/portal_projects?select=id,name,location,status,land_title,property_type,created_at&order=created_at.desc`,
      {
        method: 'GET',
        headers: {
          apikey: supa.apiKey,
          Authorization: `Bearer ${supa.apiKey}`,
          Accept: 'application/json'
        }
      }
    );
    if (!res.ok) {
      return {
        source: 'local-catalog',
        liveSynced: false,
        projects: webProjects,
        portalProjects: [] as unknown[]
      };
    }
    const rows = await res.json();
    const portalProjects = Array.isArray(rows) ? rows : [];
    return {
      source: 'supabase+local',
      liveSynced: true,
      projects: webProjects,
      portalProjects
    };
  } catch {
    return {
      source: 'local-catalog',
      liveSynced: false,
      projects: webProjects,
      portalProjects: [] as unknown[]
    };
  }
}
