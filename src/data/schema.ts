import { SITE } from './site';

const logo = `${SITE.url}/logo-512.png`;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  legalName: SITE.legalName,
  alternateName: ['OPUS Embedded Ltd.', 'Opus Embedded'],
  slogan: SITE.tagline,
  url: SITE.url,
  logo: { '@type': 'ImageObject', url: logo, width: 512, height: 512 },
  description: SITE.description,
  email: SITE.email.sales,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.countryCode,
  },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email.sales, availableLanguage: ['English', 'Turkish'] },
    { '@type': 'ContactPoint', contactType: 'technical support', email: SITE.email.technical, availableLanguage: ['English', 'Turkish'] },
  ],
  sameAs: [SITE.social.linkedin],
  knowsAbout: ['Inertial measurement unit', 'AHRS', 'Inertial navigation system', 'GNSS-INS', 'Real-time locating system', 'Sensor fusion', 'Extended Kalman filter'],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { '@id': `${SITE.url}/#organization` },
  inLanguage: 'en',
};

export function productSchema(p: {
  name: string; description: string; image: string; path: string; sku?: string; category?: string;
  properties?: [string, string][];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    image: new URL(p.image, SITE.url).href,
    url: new URL(p.path, SITE.url).href,
    ...(p.sku ? { sku: p.sku, mpn: p.sku } : {}),
    category: p.category ?? 'Inertial Measurement Units',
    brand: { '@type': 'Brand', name: 'OPUS Embedded' },
    manufacturer: { '@id': `${SITE.url}/#organization` },
    ...(p.properties
      ? { additionalProperty: p.properties.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })) }
      : {}),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}
