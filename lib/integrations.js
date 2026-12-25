const { getSupabaseConfig, getResendConfig } = require('./env');
const { EVC_WEB_PROJECTS, getEcosystemConfig } = require('./ecosystem');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isExternalDeliveryDisabled(env = process.env) {
  return env.EVC_DISABLE_EXTERNAL_DELIVERY === '1' || env.EVC_DISABLE_EXTERNAL_DELIVERY === 'true';
}

async function persistToSupabase(table, payload, options = {}) {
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
    return { ok: false, error: err.message };
  }
}

async function sendResendEmail({ to, subject, html, replyTo }, options = {}) {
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
    const body = {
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
    const data = await res.json().catch(() => ({}));
    return { ok: true, id: data.id || null };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

async function deliverContactSubmission(record, options = {}) {
  const env = options.env || process.env;
  const resend = getResendConfig(env);
  const source = record.source || 'evc-web';

  const [supabaseResult, adminEmailResult] = await Promise.all([
    persistToSupabase(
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
    ),
    sendResendEmail(
      {
        to: resend.contactToEmail,
        replyTo: record.email,
        subject: `New EVC Inquiry (${source}) from ${record.name || record.email}`,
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
    )
  ]);

  return { supabase: supabaseResult, resend: adminEmailResult };
}

async function deliverNewsletterSubmission(record, duplicate = false, options = {}) {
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
      ? Promise.resolve({ skipped: true, reason: 'duplicate_subscriber' })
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

async function fetchSharedProjects(options = {}) {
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
      portalProjects: []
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
        portalProjects: []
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
      portalProjects: []
    };
  }
}

module.exports = {
  deliverContactSubmission,
  deliverNewsletterSubmission,
  fetchSharedProjects,
  persistToSupabase,
  sendResendEmail
};
