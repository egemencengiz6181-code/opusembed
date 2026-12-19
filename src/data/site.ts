// Single source of truth for company information.
// Everything here feeds the header, footer, contact page and structured data (JSON-LD).

export const SITE = {
  url: 'https://www.opusembedded.com',
  name: 'OPUS Embedded',
  shortName: 'OPUS',
  legalName: 'OPUS Embedded Donanım ve Yazılım Ltd. Şti.',
  tagline: 'Embedded Piece of Art',
  description:
    'OPUS Embedded designs low-SWaP-C inertial sensing and navigation products — SMD and rugged IMU, AHRS and GNSS-INS modules — plus indoor positioning (RTLS) systems. Designed and calibrated in Teknopark Ankara, Türkiye.',
  locale: 'en_US',
  email: {
    sales: 'sales@opusembedded.com',
    technical: 'technical@opusembedded.com',
  },
  address: {
    street: 'İvedik OSB Mah. 2224. Cad. No: 1, F-ÜZ16, Teknopark Ankara',
    locality: 'Yenimahalle',
    region: 'Ankara',
    country: 'Türkiye',
    countryCode: 'TR',
  },
  mapsUrl: 'https://maps.app.goo.gl/PAGYKqsARkQBMpTn6',
  mapsEmbed:
    'https://www.google.com/maps?q=Teknopark+Ankara,+%C4%B0vedik+OSB,+2224.+Cad.+No:1,+Yenimahalle,+Ankara&output=embed',
  social: {
    linkedin: 'https://www.linkedin.com/company/opus-embedded/',
  },
  // Contact form endpoint (Formspree / Web3Forms / own API). Leave empty to fall back to a mailto: link.
  formEndpoint: '',
  stats: [
    { value: '100+', label: 'Devices in the field' },
    { value: '5+', label: 'Years of engineering' },
    { value: '4', label: 'Navigation product families' },
    { value: '24h', label: 'Reply policy on every inquiry' },
  ],
} as const;

export type NavItem = { label: string; href: string; desc?: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  {
    label: 'Inertial Sensing',
    href: '/inertial-sensing',
    children: [
      { label: 'Type-P', href: '/inertial-sensing/type-p', desc: 'SMD IMU / AHRS — from 10 × 10 mm' },
      { label: 'Type-R', href: '/inertial-sensing/type-r', desc: 'Rugged IMU / AHRS — 30 × 30 mm' },
      { label: 'Type-G', href: '/inertial-sensing/type-g', desc: 'Rugged GNSS-INS, MAVLink ready' },
      { label: 'Type-N', href: '/inertial-sensing/type-n', desc: 'Tiny GNSS / INS with spoof detection' },
      { label: 'Product Selector', href: '/inertial-sensing/product-selector', desc: 'Find the right sensor in seconds' },
    ],
  },
  { label: 'Indoor Positioning', href: '/indoor-positioning' },
  { label: 'Resources', href: '/resources' },
  { label: 'Company', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
