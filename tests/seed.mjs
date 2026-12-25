import fs from 'fs';
import path from 'path';

export const ALL_PUBLIC_ROUTES = [
  '/',
  '/portfolio',
  '/why-us',
  '/buy-land',
  '/the-providence',
  '/evc-blog',
  '/riyadh-golf-city',
  '/build-projects',
  '/investment',
  '/exchange',
  '/almond-garden',
  '/book-inspection',
  '/riyadh-tech-city',
  '/the-castle',
  '/contact',
  '/afonja-boulevard',
  '/moniya',
  '/alabata',
  '/idera-farm-city',
  '/omu-epe',
  '/vision-smart-city',
  '/eden-crest',
  '/broadway-residentials',
  '/privacy-policy'
];

export const LOCALE_SPOT_ROUTES = [
  '/en',
  '/en/',
  '/en/portfolio',
  '/en/contact',
  '/en/buy-land'
];

export const TRAILING_SLASH_SPOT_ROUTES = [
  '/portfolio/',
  '/contact/',
  '/why-us/',
  '/the-providence/'
];

export const SEED_CONTACTS = [
  {
    name: 'Adaeze Okafor',
    email: 'adaeze.okafor@example.com',
    message: 'Interested in 2 residential plots at The Providence. Please share payment plans and inspection dates.'
  },
  {
    name: 'Tunde Bakare',
    email: 'tunde.bakare@example.com',
    message: 'Requesting corporate investment brochure for Riyadh Tech City.'
  }
];

export const SEED_NEWSLETTERS = [
  { email: 'investor.one@example.com', userGroup: 'luxury-owners' },
  { email: 'investor.two@example.com', userGroup: 'land-updates' }
];

export const INVALID_EMAILS = ['not-an-email', 'missing@domain', '@nodomain.com', ''];

export function resetSeedDataDir(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  const filePath = path.join(dataDir, 'submissions.json');
  const initial = {
    contacts: [
      {
        id: 'seed_contact_1',
        name: 'Seeded Baseline Inquiry',
        email: 'baseline@example.com',
        message: 'Initial seeded inquiry for verification.',
        receivedAt: '2026-01-01T00:00:00.000Z'
      }
    ],
    newsletters: [
      {
        id: 'seed_sub_1',
        email: 'baseline-sub@example.com',
        userGroup: 'baseline',
        subscribedAt: '2026-01-01T00:00:00.000Z'
      }
    ]
  };
  fs.writeFileSync(filePath, JSON.stringify(initial, null, 2), 'utf8');
  return filePath;
}

export function readSeedSubmissions(dataDir) {
  const filePath = path.join(dataDir, 'submissions.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}
