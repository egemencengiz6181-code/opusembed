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
    { value: '100+', label: { en: 'Devices in the field', tr: 'Sahada çalışan cihaz', de: 'Geräte im Feldeinsatz' } },
    { value: '5+', label: { en: 'Years of engineering', tr: 'Yıllık mühendislik deneyimi', de: 'Jahre Engineering-Erfahrung' } },
    { value: '4', label: { en: 'Navigation product families', tr: 'Navigasyon ürün ailesi', de: 'Navigations-Produktfamilien' } },
    { value: '24h', label: { en: 'Reply policy on every inquiry', tr: 'Her talebe yanıt garantisi', de: 'Antwortzeit auf jede Anfrage' } },
  ],
} as const;
