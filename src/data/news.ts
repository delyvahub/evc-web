export interface NewsItem {
  outlet: string;
  title: string;
  href: string;
}

/** Press coverage, newest first. The blog lists all of it; the home page slider shows the cards. */
export const NEWS: NewsItem[] = [
  { outlet: 'BusinessDay', title: 'EVC expands to Abuja, unveils two estates in prime locations', href: 'https://businessday.ng/news-2/article/evc-expands-to-abuja-unveils-two-estates-in-prime-locations/' },
  { outlet: 'The Guardian', title: 'EVC completes allocation of three-in-one real estate project in 2026', href: 'https://guardian.ng/property/real-estate/evc-completes-allocation-of-three-in-one-real-estate-project-in-2026/' },
  { outlet: 'The Sun', title: 'EVC targets nationwide, African expansion after four years', href: 'https://thesun.ng/evc-targets-nationwide-african-expansion-after-four-years/' },
  { outlet: 'Tribune', title: 'EVC marks fourth anniversary, rewards outstanding staff', href: 'https://tribuneonlineng.com/evc-marks-fourth-anniversary-rewards-outstanding-staff/' },
  { outlet: 'Vanguard', title: 'EVC eyes expansion beyond Kwara on second anniversary', href: 'https://www.vanguardngr.com/2024/09/evc-eyes-expansion-beyond-kwara-on-second-anniversary/' },
  { outlet: 'The Guardian', title: 'EVC launches Riyadh Golf City in Ilorin', href: 'https://guardian.ng/news/evc-launches-riyadh-golf-city-in-ilorin-extends-sola-rahmans-ambassadorial-deal/' },
  { outlet: 'The Nation', title: 'Urban living is our goal for young millennials, others', href: 'https://thenationonlineng.net/urban-living-is-our-ultimate-goal-for-young-millennials-others-evc/' },
  { outlet: 'The Sun', title: 'Firm allocates maiden estate in Kwasu community to clients', href: 'https://sunnewsonline.com/firm-allocates-maiden-estate-in-kwasu-community-to-customers/' }
];
