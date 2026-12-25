import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import {
  ALL_PUBLIC_ROUTES,
  LOCALE_SPOT_ROUTES,
  TRAILING_SLASH_SPOT_ROUTES,
  SEED_CONTACTS,
  SEED_NEWSLETTERS,
  resetSeedDataDir,
  readSeedSubmissions
} from './seed.mjs';

const require = createRequire(import.meta.url);
const { createAppServer } = require('../server.js');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'evc-server-test-'));
resetSeedDataDir(tmpDir);

const { server } = createAppServer({
  dataDir: tmpDir,
  env: { ...process.env, EVC_DISABLE_EXTERNAL_DELIVERY: '1' }
});
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test('GET /api/health returns healthy JSON with security headers', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.status, 'healthy');
  assert.equal(typeof body.integrations.supabaseConfigured, 'boolean');
  assert.equal(typeof body.integrations.resendConfigured, 'boolean');
  assert.equal(body.integrations.supabaseConfigured, true);
  assert.equal(body.integrations.resendConfigured, true);
  assert.equal(JSON.stringify(body).includes('re_'), false);
});

test('All 24 public routes, /en/ locale routes, and trailing-slash routes return 200 HTML', async () => {
  const routes = [...ALL_PUBLIC_ROUTES, ...LOCALE_SPOT_ROUTES, ...TRAILING_SLASH_SPOT_ROUTES];
  for (const route of routes) {
    const res = await fetch(`${baseUrl}${route}`);
    assert.equal(res.status, 200, `Expected 200 for ${route}, got ${res.status}`);
    assert.match(res.headers.get('content-type') || '', /text\/html/i);
    assert.equal(res.headers.get('cache-control'), 'public, max-age=0, must-revalidate');
  }
});

test('Unknown routes and /404 return HTTP 404 with noindex HTML', async () => {
  for (const route of ['/404', '/does-not-exist-anywhere', '/en/does-not-exist']) {
    const res = await fetch(`${baseUrl}${route}`);
    assert.equal(res.status, 404, `Expected 404 for ${route}`);
    const html = await res.text();
    assert.match(html, /noindex/i);
  }
});

test('Security: blocks path traversal, dotfiles, and sensitive repo files', async () => {
  const blocked = [
    '/server.js',
    '/package.json',
    '/vercel.json',
    '/netlify.toml',
    '/README.md',
    '/.env',
    '/.env.example',
    '/.git/HEAD',
    '/.gitignore',
    '/lib/env.js',
    '/lib/ecosystem.js',
    '/lib/integrations.js',
    '/supabase/config.toml',
    '/supabase/migrations/20260503000000_create_evc_web_leads.sql',
    '/scripts/build.mjs',
    '/tools/audit_links.js',
    '/../../etc/passwd',
    '/%2e%2e/server.js',
    '/images/../../server.js'
  ];
  for (const p of blocked) {
    const res = await fetch(`${baseUrl}${p}`);
    assert.ok(
      res.status === 400 || res.status === 404,
      `Sensitive path ${p} must be blocked (got ${res.status})`
    );
  }
});

test('Malformed percent-encoding returns 400 without crashing server', async () => {
  const res = await fetch(`${baseUrl}/%E0%A4%A`);
  assert.equal(res.status, 400);
  // Confirm server is still healthy afterward
  const health = await fetch(`${baseUrl}/api/health`);
  assert.equal(health.status, 200);
});

test('Unsupported HTTP methods return 405 Method Not Allowed', async () => {
  const res = await fetch(`${baseUrl}/`, { method: 'DELETE' });
  assert.equal(res.status, 405);
  const apiRes = await fetch(`${baseUrl}/api/contact`, { method: 'GET' });
  assert.equal(apiRes.status, 405);
});

test('Static assets have immutable Cache-Control and support HEAD', async () => {
  const res = await fetch(`${baseUrl}/images/SOYxpOWeDRgswspC9laulqTxpsk.png`, { method: 'HEAD' });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'public, max-age=31536000, immutable');
  assert.equal(res.headers.get('content-type'), 'image/png');
});

test('POST /api/contact validates and persists seeded inquiries', async () => {
  const bad = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ Name: 'No Email', Email: 'invalid', Message: 'Hi' })
  });
  assert.equal(bad.status, 400);

  for (const seed of SEED_CONTACTS) {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Name: seed.name, Email: seed.email, Message: seed.message })
    });
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.ok, true);
    assert.ok(json.id);
  }

  const stored = readSeedSubmissions(tmpDir);
  assert.equal(stored.contacts.length, 1 + SEED_CONTACTS.length);
  assert.equal(stored.contacts[1].email, SEED_CONTACTS[0].email);
});

test('POST /api/newsletter validates, deduplicates, and persists seeded subscribers', async () => {
  const bad = await fetch(`${baseUrl}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'email=bad-email'
  });
  assert.equal(bad.status, 400);

  const sub = SEED_NEWSLETTERS[0];
  const first = await fetch(`${baseUrl}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `email=${encodeURIComponent(sub.email)}&userGroup=${encodeURIComponent(sub.userGroup)}`
  });
  assert.equal(first.status, 200);
  const firstJson = await first.json();
  assert.equal(firstJson.ok, true);
  assert.equal(firstJson.duplicate, false);

  const second = await fetch(`${baseUrl}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `email=${encodeURIComponent(sub.email)}`
  });
  assert.equal(second.status, 200);
  const secondJson = await second.json();
  assert.equal(secondJson.ok, true);
  assert.equal(secondJson.duplicate, true);
});

test('Shared Supabase + Resend integration delivers contact & newsletter payloads using shared .env keys', async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, method: init.method, headers: init.headers, body: JSON.parse(init.body) });
    return {
      ok: true,
      status: 201,
      json: async () => ({ id: 'mock_email_123' }),
      text: async () => ''
    };
  };

  const mockEnv = {
    VITE_SUPABASE_URL: 'https://shared-evc.supabase.co',
    VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_shared_key',
    RESEND_API_KEY: 're_shared_test_key',
    PORTAL_FROM_EMAIL: 'EVC <portal@evcng.com>',
    EVC_CONTACT_TO_EMAIL: 'contact@evcng.com'
  };

  const { server: intServer } = createAppServer({ dataDir: '', env: mockEnv, fetchImpl: mockFetch });
  await new Promise((resolve) => intServer.listen(0, '127.0.0.1', resolve));
  const intUrl = `http://127.0.0.1:${intServer.address().port}`;

  try {
    const contactRes = await fetch(`${intUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        Name: 'Chidi Obi',
        Email: 'chidi@example.com',
        Message: 'Requesting inspection at Almond Garden.'
      })
    });
    assert.equal(contactRes.status, 200);
    const contactJson = await contactRes.json();
    assert.equal(contactJson.ok, true);
    assert.equal(contactJson.delivery.supabase, true);
    assert.equal(contactJson.delivery.resend, true);

    const subRes = await fetch(`${intUrl}/api/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'email=chidi%40example.com&userGroup=luxury-owners'
    });
    assert.equal(subRes.status, 200);
    const subJson = await subRes.json();
    assert.equal(subJson.ok, true);
    assert.equal(subJson.delivery.supabase, true);
    assert.equal(subJson.delivery.resend, true);

    assert.equal(calls.length, 4);
    assert.equal(calls[0].url, 'https://shared-evc.supabase.co/rest/v1/web_contact_inquiries');
    assert.equal(calls[0].headers.apikey, 'sb_publishable_shared_key');
    assert.equal(calls[0].body.source, 'evc-web');
    assert.equal(calls[1].url, 'https://api.resend.com/emails');
    assert.equal(calls[1].headers.Authorization, 'Bearer re_shared_test_key');
    assert.equal(calls[1].body.from, 'EVC <portal@evcng.com>');
    assert.equal(calls[1].body.reply_to, 'chidi@example.com');
    assert.equal(calls[2].url, 'https://shared-evc.supabase.co/rest/v1/web_newsletter_subscribers');
    assert.equal(calls[3].url, 'https://api.resend.com/emails');
    assert.deepEqual(calls[3].body.to, ['chidi@example.com']);
  } finally {
    await new Promise((resolve) => intServer.close(resolve));
  }
});

test('GET /api/ecosystem & /api/projects link all 4 EVC projects with suite CORS and shared Supabase catalog', async () => {
  const mockFetch = async (url) => {
    if (url.includes('/rest/v1/portal_projects')) {
      return {
        ok: true,
        status: 200,
        json: async () => [
          {
            id: 'proj-1',
            name: 'The Providence',
            location: 'Ilorin, Kwara State',
            status: 'active',
            land_title: 'C of O',
            property_type: 'Residential'
          }
        ]
      };
    }
    return { ok: true, status: 201, json: async () => ({ id: 'ok' }), text: async () => '' };
  };

  const mockEnv = {
    VITE_SUPABASE_PROJECT_ID: 'unuhnhknczcgxqaekzrh',
    VITE_SUPABASE_URL: 'https://unuhnhknczcgxqaekzrh.supabase.co',
    VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_pub_test',
    RESEND_API_KEY: 're_test',
    PORTAL_FROM_EMAIL: 'EVC <portal@evcng.com>'
  };

  const { server: ecoServer } = createAppServer({ dataDir: '', env: mockEnv, fetchImpl: mockFetch });
  await new Promise((resolve) => ecoServer.listen(0, '127.0.0.1', resolve));
  const ecoUrl = `http://127.0.0.1:${ecoServer.address().port}`;

  try {
    // Trusted EVC ERP / Client Portal origin gets CORS header
    const ecoRes = await fetch(`${ecoUrl}/api/ecosystem`, {
      headers: { Origin: 'https://workspace.evcng.com' }
    });
    assert.equal(ecoRes.status, 200);
    assert.equal(ecoRes.headers.get('access-control-allow-origin'), 'https://workspace.evcng.com');
    const ecoJson = await ecoRes.json();
    assert.equal(ecoJson.ok, true);
    assert.equal(ecoJson.apps.web.url, 'https://www.evcng.com');
    assert.equal(ecoJson.apps.erp.url, 'https://workspace.evcng.com');
    assert.equal(ecoJson.apps.clientPortal.url, 'https://workspace.evcng.com/portal');
    assert.equal(ecoJson.apps.marketplace.url, 'https://marketplace.evcng.com');
    assert.equal(ecoJson.sharedBackend.supabaseProjectId, 'unuhnhknczcgxqaekzrh');

    // Untrusted origin does NOT receive Access-Control-Allow-Origin
    const untrustedRes = await fetch(`${ecoUrl}/api/ecosystem`, {
      headers: { Origin: 'https://untrusted.example.com' }
    });
    assert.equal(untrustedRes.status, 200);
    assert.equal(untrustedRes.headers.get('access-control-allow-origin'), null);

    // Marketplace origin fetches live merged project catalog from shared Supabase
    const projRes = await fetch(`${ecoUrl}/api/projects`, {
      headers: { Origin: 'https://marketplace.evcng.com' }
    });
    assert.equal(projRes.status, 200);
    assert.equal(projRes.headers.get('access-control-allow-origin'), 'https://marketplace.evcng.com');
    const projJson = await projRes.json();
    assert.equal(projJson.ok, true);
    assert.equal(projJson.liveSynced, true);
    assert.equal(projJson.projects.length, 13);
    assert.equal(projJson.portalProjects.length, 1);
    assert.equal(projJson.portalProjects[0].name, 'The Providence');
  } finally {
    await new Promise((resolve) => ecoServer.close(resolve));
  }
});
