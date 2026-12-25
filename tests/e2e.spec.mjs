import { test, expect } from '@playwright/test';
import path from 'path';
import {
  ALL_PUBLIC_ROUTES,
  LOCALE_SPOT_ROUTES,
  TRAILING_SLASH_SPOT_ROUTES,
  SEED_CONTACTS,
  SEED_NEWSLETTERS,
  resetSeedDataDir,
  readSeedSubmissions
} from './seed.mjs';

const E2E_DATA_DIR = path.resolve(process.cwd(), 'test-results', 'e2e-seed-data');

test.beforeAll(() => {
  resetSeedDataDir(E2E_DATA_DIR);
});

async function auditPageHealth(page, route, expectedStatus = 200) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedSameOrigin = [];

  const onConsole = (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      if (expectedStatus === 404 && text.includes('status of 404')) return;
      consoleErrors.push(text);
    }
  };
  const onPageError = (err) => pageErrors.push(err.message);
  const onResponse = (res) => {
    const url = res.url();
    if (url.startsWith('http://127.0.0.1:3131/') && res.status() >= 400) {
      // Allow intentional 404 on the 404 route itself
      if (expectedStatus === 404 && new URL(url).pathname === route) return;
      failedSameOrigin.push(`${res.status()} ${url}`);
    }
  };

  page.on('console', onConsole);
  page.on('pageerror', onPageError);
  page.on('response', onResponse);

  const response = await page.goto(route, { waitUntil: 'load', timeout: 30_000 }).catch(async () => {
    return await page.goto(route, { waitUntil: 'domcontentloaded' });
  });
  expect(response, `No HTTP response for ${route}`).not.toBeNull();
  expect(response.status(), `Unexpected status for ${route}`).toBe(expectedStatus);

  // Wait for Framer hydration & initial paint (bounded so third-party iframes never stall)
  await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
  await page.waitForTimeout(250);

  const pageAudit = await page.evaluate(() => {
    const title = document.title.trim();
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
    const ogUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content') || '';
    const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content') || '';
    const bodyTextLen = (document.body?.innerText || '').trim().length;

    const brokenImages = [];
    for (const img of document.querySelectorAll('img')) {
      const style = window.getComputedStyle(img);
      const rect = img.getBoundingClientRect();
      const inViewport = rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0 && rect.height > 0;
      const visible = style.display !== 'none' && style.visibility !== 'hidden' && img.offsetWidth > 0;
      const isLazyOffscreen = img.loading === 'lazy' && !inViewport;
      if (visible && !isLazyOffscreen && (!img.complete || img.naturalWidth === 0)) {
        brokenImages.push(img.getAttribute('src') || '(no src)');
      }
    }

    const unsafeBlankLinks = [];
    for (const a of document.querySelectorAll('a[target="_blank"]')) {
      const rel = (a.getAttribute('rel') || '').toLowerCase();
      if (!rel.includes('noopener')) {
        unsafeBlankLinks.push(a.getAttribute('href') || '(no href)');
      }
    }

    const hasFramerStagingDomain = document.documentElement.innerHTML.includes('evc-cloudflare-workers.framer.website');

    return {
      title,
      canonical,
      ogUrl,
      robots,
      bodyTextLen,
      brokenImages,
      unsafeBlankLinks,
      hasFramerStagingDomain
    };
  });

  page.off('console', onConsole);
  page.off('pageerror', onPageError);
  page.off('response', onResponse);

  expect(pageAudit.title.length, `${route}: empty <title>`).toBeGreaterThan(0);
  expect(pageAudit.canonical, `${route}: canonical must use www.evcng.com`).toMatch(/^https:\/\/www\.evcng\.com(\/|$)/);
  expect(pageAudit.ogUrl, `${route}: og:url must use www.evcng.com`).toMatch(/^https:\/\/www\.evcng\.com(\/|$)/);
  expect(pageAudit.hasFramerStagingDomain, `${route}: still references framer staging domain`).toBe(false);
  expect(pageAudit.bodyTextLen, `${route}: rendered body is unexpectedly empty`).toBeGreaterThan(20);
  expect(pageAudit.brokenImages, `${route}: broken visible images`).toEqual([]);
  expect(pageAudit.unsafeBlankLinks, `${route}: target="_blank" without noopener`).toEqual([]);
  expect(pageErrors, `${route}: uncaught page errors`).toEqual([]);
  expect(failedSameOrigin, `${route}: failed same-origin requests`).toEqual([]);
  expect(consoleErrors, `${route}: console errors`).toEqual([]);

  if (expectedStatus === 404) {
    expect(pageAudit.robots.toLowerCase()).toContain('noindex');
  }
}

test.describe('Full-Site Route & Asset Walkthrough (All 25 Pages)', () => {
  test.describe.configure({ mode: 'parallel' });
  for (const route of ALL_PUBLIC_ROUTES) {
    test(`Route ${route} renders cleanly with zero errors`, async ({ page }) => {
      await auditPageHealth(page, route, 200);
    });
  }

  test('404 page returns HTTP 404 cleanly with noindex', async ({ page }) => {
    await auditPageHealth(page, '/404', 404);
  });

  test('Unknown route returns HTTP 404 cleanly with noindex', async ({ page }) => {
    await auditPageHealth(page, '/non-existent-route-check', 404);
  });

  for (const route of [...LOCALE_SPOT_ROUTES, ...TRAILING_SLASH_SPOT_ROUTES]) {
    test(`Alternate route variant ${route} renders cleanly`, async ({ page }) => {
      await auditPageHealth(page, route, 200);
    });
  }
});

test.describe('Responsive & Navigation Walkthrough', () => {
  test('Desktop & mobile viewports render homepage and navigate cleanly', async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
    await expect(page.locator('h1').first()).toBeVisible();

    // Navigate via real link click to Portfolio
    const portfolioLink = page.locator('a[href="/portfolio"], a[href="./portfolio"]').first();
    await expect(portfolioLink).toBeVisible();
    await portfolioLink.click();
    await expect(page).toHaveURL(/\/portfolio\/?$/);
    await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});

    // Check mobile viewport on key pages
    await page.setViewportSize({ width: 390, height: 844 });
    for (const r of ['/', '/portfolio', '/buy-land', '/contact']) {
      await page.goto(r, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('body')).toBeVisible();
    }
  });
});

test.describe.serial('End-to-End Seeded Form Flows', () => {
  test('Contact form submits seeded inquiry to /api/contact and updates UI to Thank you', async ({ page }) => {
    const seed = SEED_CONTACTS[0];
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});

    const nameInput = page.locator('input[name="Name"]');
    const emailInput = page.locator('input[name="Email"]');
    const msgInput = page.locator('textarea[name="Message"]');
    const submitBtn = page.locator('button[type="submit"]').first();

    await expect(nameInput).toBeVisible();
    await nameInput.fill(seed.name);
    await emailInput.fill(seed.email);
    await msgInput.fill(seed.message);

    const [apiRes] = await Promise.all([
      page.waitForResponse((res) => res.url().includes('/api/contact') && res.request().method() === 'POST'),
      submitBtn.click()
    ]);

    expect(apiRes.status()).toBe(200);

    // Framer Form Button switches to "Thank you" on success
    await expect(page.getByText('Thank you', { exact: false })).toBeVisible();

    // Verify seeded data store persisted the submission
    const store = readSeedSubmissions(E2E_DATA_DIR);
    expect(store.contacts.some((c) => c.email === seed.email && c.name === seed.name)).toBe(true);
  });

  test('Newsletter/Waitlist form validates email, submits seeded subscriber to /api/newsletter, and shows confirmation', async ({ page }) => {
    const seed = SEED_NEWSLETTERS[0];
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});

    const newsletterInput = page.locator('input[name="email"][placeholder="Enter your Email"]').first();
    const newsletterSubmit = page.locator('input[type="submit"][value="Join Luxury Owners"]').first();

    await newsletterInput.scrollIntoViewIfNeeded();
    await expect(newsletterInput).toBeVisible();

    // Invalid email should NOT trigger a successful API call
    let postedInvalid = false;
    const listener = (req) => {
      if (req.url().includes('/api/newsletter')) postedInvalid = true;
    };
    page.on('request', listener);
    await newsletterInput.fill('invalid-email');
    await newsletterSubmit.click();
    await page.waitForTimeout(300);
    page.off('request', listener);
    expect(postedInvalid).toBe(false);

    // Valid seeded email submits cleanly to /api/newsletter
    await newsletterInput.fill(seed.email);
    const [apiRes] = await Promise.all([
      page.waitForResponse((res) => res.url().includes('/api/newsletter') && res.request().method() === 'POST'),
      newsletterSubmit.click()
    ]);

    expect(apiRes.status()).toBe(200);

    await expect(page.getByText("Confirmed! You're now on our waitlist.", { exact: false })).toBeVisible();

    // Verify seeded data store persisted the subscriber
    const store = readSeedSubmissions(E2E_DATA_DIR);
    expect(store.newsletters.some((s) => s.email === seed.email)).toBe(true);
  });
});
