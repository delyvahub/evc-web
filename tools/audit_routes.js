const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// 1. Audit all 25 routes on both live site and localhost
const routes = [
  '',
  'portfolio',
  'why-us',
  'buy-land',
  'the-providence',
  'evc-blog',
  'riyadh-golf-city',
  'build-projects',
  'investment',
  'exchange',
  'almond-garden',
  'book-inspection',
  'riyadh-tech-city',
  'the-castle',
  'contact',
  'afonja-boulevard',
  'moniya',
  'alabata',
  'idera-farm-city',
  'omu-epe',
  'vision-smart-city',
  'eden-crest',
  'broadway-residentials',
  'privacy-policy',
  '404'
];

function fetchLive(slug) {
  return new Promise((resolve) => {
    https.get('https://www.evcng.com/' + slug, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', (e) => resolve({ error: e.message }));
  });
}

function fetchLocal(slug) {
  return new Promise((resolve) => {
    http.get('http://localhost:3000/' + slug, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', (e) => resolve({ error: e.message }));
  });
}

async function auditPages() {
  console.log('=== 1. AUDITING PAGES & ROUTES ===');
  for (const r of routes) {
    const live = await fetchLive(r);
    const localClean = await fetchLocal(r);
    const localSlash = await fetchLocal(r ? r + '/' : '');
    const localHtml = await fetchLocal(r ? r + '.html' : 'index.html');

    console.log(`Route [/${r}]: Live=${live.status} | Local Clean=${localClean.status} | Local Slash=${localSlash.status} | Local Html=${localHtml.status}`);
  }
}

auditPages();
