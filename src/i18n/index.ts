// i18n core. English is the default locale and lives at the root (no prefix) so existing URLs keep their rankings.
export const LOCALES = ['en', 'tr', 'de'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LANG_META: Record<Lang, { label: string; native: string; hreflang: string; og: string }> = {
  en: { label: 'EN', native: 'English', hreflang: 'en', og: 'en_US' },
  tr: { label: 'TR', native: 'Türkçe', hreflang: 'tr', og: 'tr_TR' },
  de: { label: 'DE', native: 'Deutsch', hreflang: 'de', og: 'de_DE' },
};

/** For [...lang] routes: undefined = English at the root. */
export const langPaths = () => LOCALES.map((l) => ({ params: { lang: l === DEFAULT_LANG ? undefined : l } }));

export function getLang(url: URL): Lang {
  const seg = url.pathname.split('/')[1]?.replace(/\.html$/, '') as Lang;
  return (LOCALES as readonly string[]).includes(seg) && seg !== DEFAULT_LANG ? seg : DEFAULT_LANG;
}

/** Path without the locale prefix and without .html, e.g. /tr/contact.html -> /contact */
export function stripLang(pathname: string): string {
  let p = pathname.replace(/\.html$/, '').replace(/\/index$/, '');
  const seg = p.split('/')[1];
  if ((LOCALES as readonly string[]).includes(seg)) p = p.slice(seg.length + 1);
  p = p.replace(/(.)\/$/, '$1');
  return p || '/';
}

/** Localize an internal href. Leaves external links, mailto:, #hash-only and /docs/ files untouched. */
export function localize(href: string, lang: Lang): string {
  if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/docs/') || lang === DEFAULT_LANG) return href;
  const m = href.match(/^([^?#]*)(.*)$/)!;
  const path = m[1] === '/' ? '' : m[1];
  return `/${lang}${path}${m[2]}` || `/${lang}`;
}

/** Helper bound to a language: const l = useL(lang); l('/contact') */
export const useL = (lang: Lang) => (href: string) => localize(href, lang);

/** Pick the current language from a { en, tr, de } dictionary. */
export const pick = <T>(dict: Record<Lang, T>, lang: Lang): T => dict[lang] ?? dict.en;
