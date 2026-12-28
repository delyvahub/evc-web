export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
  accent?: boolean;
}

export const MARKETPLACE_URL = 'https://marketplace.evcng.com/shop';

/** The estates whose marketplace listing has a different address. */
const LISTINGS: Record<string, string> = { alabata: 'the-providence-alabata', moniya: 'the-providence-moniya', 'omu-epe': 'the-providence-omu-epe' };

/** Where an estate's Purchase button goes: its own marketplace listing. */
export const purchaseUrl = (slug: string) => new URL(`/product/${LISTINGS[slug] ?? slug}`, MARKETPLACE_URL).href;

export const SITE_META = {
  name: 'Experience Vision Creations',
  shortName: 'EVC',
  title: 'Experience Vision Creations',
  description: 'Real Estate | Construction | Investment',
  url: 'https://www.evcng.com',
  ogImage: '/images/BGwA7NSi2t9fhyan2qNdQNdcN7o.png',
  favicon: '/images/SOYxpOWeDRgswspC9laulqTxpsk.png',
  appleTouchIcon: '/images/ZYAfjeLZUp1ggGcxuCP4aM5zuE.png',
  logoLight: '/images/Ocs5ycFPrY1OrwO0VlsaYGvY.png',
  logoFooter: '/images/BRz1HLQeFiLD2mVM4NCA1VyPK4.png'
} as const;

export const PORTFOLIO_DROPDOWN_ITEMS: NavLinkItem[] = [
  { label: 'All Portfolio', href: '/portfolio' },
  { label: 'Buy Land', href: '/buy-land' },
  { label: 'Build Projects', href: '/build-projects' },
  { label: 'Investment', href: '/investment' }
];

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { label: 'Why Us', href: '/why-us' },
  { label: 'Marketplace', href: MARKETPLACE_URL, external: true },
  { label: 'Blog', href: '/evc-blog' },
  { label: 'Book Inspection', href: '/book-inspection' },
  { label: 'Become a Realtor', href: '/become-a-realtor', accent: true }
];

export const FOOTER_BRAND_SUMMARY =
  'We are a company that specializes in building construction and passionate about bringing designs to live.';

export const FOOTER_PORTFOLIO_LINKS: NavLinkItem[] = [
  { label: 'Portfolio', href: '/' },
  { label: 'Buy Land', href: '/buy-land' },
  { label: 'Build Projects', href: '/build-projects' },
  { label: 'Investment', href: '/investment' }
];

export const FOOTER_EVC_LINKS: NavLinkItem[] = [
  { label: 'Why EVC', href: '/why-us' },
  { label: 'Marketplace', href: MARKETPLACE_URL, external: true },
  { label: 'Blog', href: '/evc-blog' },
  { label: 'Book Inspection', href: '/book-inspection' }
];

export const officeAddress = (office: { lines: readonly string[] }) => office.lines.join(' ');

export const OFFICES = {
  ilorin: {
    labelDesktop: 'ILORIN OFFICE',
    labelMobile: 'ILORIN BRANCH',
    lines: ['Plot 7A, Adelodun Road,', 'Bodunde Street Flower', 'Garden G.R.A, Ilorin.'],
    map: '8.499050578817483,4.584398437218385'
  },
  ibadan: {
    labelDesktop: 'IBADAN OFFICE',
    labelMobile: 'IBADAN BRANCH',
    lines: ['Plot 11, Oluyoro Avenue,', 'Off Awolowo Rd, Bodija,', 'Ibadan, Oyo State.'],
    map: undefined
  }
} as const;

export const CONTACT_CHANNELS = {
  email: 'contact@evcng.com',
  emailHref: 'mailto:contact@evcng.com',
  phoneDisplay: 'Schedule Call',
  phoneNumber: '+234 708 293 8870',
  whatsappNumber: '+234 806 492 4874',
  phoneHours: 'Available Mon - Fri',
  phoneHref: 'tel:+2347082938870',
  whatsappHref: 'https://wa.me/2348064924874',
  mapUrlDefault: 'https://maps.google.com/maps?q=8.499050578817483,4.584398437218385&z=15&output=embed',
  mapUrlHome: 'https://maps.google.com/maps?q=8.490193843410005,4.582427437426635&z=15&output=embed'
} as const;

export const PRESS_PARTNERS = [
  { name: 'Tribune Online', logo: '/images/LLnNJeSY6iHRTthOjrXvmjvM.png', href: 'https://psxid.figma.com/v9jp9sgvhkam' },
  { name: 'Leadership', logo: '/images/JmYBeSFVfxhO0sgh6RbyintyfRk.webp', href: 'https://psxid.figma.com/v9jp9sgvhkam' },
  { name: 'The Guardian', logo: '/images/8Df8LiYYa8qmBi2n3SCmP2mbkM.png', href: 'https://psxid.figma.com/v9jp9sgvhkam' },
  { name: 'The Sun', logo: '/images/yQmZ3OgxZvTlhYv7AZb5gl5D5ms.png', href: 'https://psxid.figma.com/v9jp9sgvhkam' },
  { name: 'THE NATION', logo: '/images/gNSTct2XnXLQC5B6jpxgUrko4Rw.svg', href: undefined },
  { name: 'Business Day', logo: '/images/JFD0guI8R8nHFLaA1vHc907n5FQ.png', href: undefined }
] as const;

export const COMPANY_STATS = [
  { label: 'Years experience', value: '6' },
  { label: 'Projects completed', value: '10' },
  { label: 'Clients served', value: '2000+' },
  { label: 'Investments Sold', value: 'N3b+' }
] as const;
