import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import CATS from './blog-categories.json';

export type Post = CollectionEntry<'blog'>;
export type CatKey = keyof typeof CATS;
export const CATEGORIES = CATS as Record<CatKey, Record<Lang, { name: string; slug: string; desc: string }>>;
export const CAT_KEYS = Object.keys(CATS) as CatKey[];

export const BLOG_UI = {
  en: {
    title: 'Blog: Inertial Sensing, Navigation & RTLS',
    desc: 'Practical articles on IMUs, AHRS, INS, GNSS-INS and indoor positioning from the OPUS Embedded engineering team in Ankara.',
    eyebrow: 'OPUS Blog', h1: 'Notes from the <em>lab.</em>',
    lead: 'How inertial sensors behave, how to read their datasheets and how to get them working in real systems. Written by the engineers who design and calibrate OPUS devices.',
    all: 'All articles', categories: 'Categories', read: 'Read article', min: 'min read', updated: 'Updated', published: 'Published',
    author: 'OPUS Embedded Engineering Team', toc: 'In this article', related: 'Related products', more: 'More articles',
    catEyebrow: 'Category', back: 'All articles', share: 'Questions about this topic?', shareText: 'Our engineers answer technical questions by email, usually within a day.', ask: 'Ask an engineer',
    dateLocale: 'en-GB', empty: 'No articles in this category yet.', soon: 'New articles are on the way.',
  },
  tr: {
    title: 'Blog: Ataletsel Algılama, Navigasyon ve RTLS',
    desc: 'Ankara’daki OPUS Embedded mühendislik ekibinden IMU, AHRS, INS, GNSS-INS ve iç mekân konumlandırma üzerine uygulamalı yazılar.',
    eyebrow: 'OPUS Blog', h1: 'Laboratuvardan <em>notlar.</em>',
    lead: 'Ataletsel sensörler nasıl davranır, datasheet’leri nasıl okunur ve gerçek sistemlerde nasıl çalıştırılır? OPUS cihazlarını tasarlayan ve kalibre eden mühendislerin kaleminden.',
    all: 'Tüm yazılar', categories: 'Kategoriler', read: 'Yazıyı oku', min: 'dk okuma', updated: 'Güncellendi', published: 'Yayın',
    author: 'OPUS Embedded Mühendislik Ekibi', toc: 'Bu yazıda', related: 'İlgili ürünler', more: 'Diğer yazılar',
    catEyebrow: 'Kategori', back: 'Tüm yazılar', share: 'Bu konuda sorunuz mu var?', shareText: 'Mühendislerimiz teknik soruları e-postayla, genellikle bir gün içinde yanıtlar.', ask: 'Mühendise sorun',
    dateLocale: 'tr-TR', empty: 'Bu kategoride henüz yazı yok.', soon: 'Yeni yazılar yakında burada.',
  },
  de: {
    title: 'Blog: Inertialsensorik, Navigation & RTLS',
    desc: 'Praxisartikel zu IMU, AHRS, INS, GNSS-INS und Indoor-Ortung vom Engineering-Team von OPUS Embedded in Ankara.',
    eyebrow: 'OPUS Blog', h1: 'Notizen aus dem <em>Labor.</em>',
    lead: 'Wie sich Inertialsensoren verhalten, wie man ihre Datenblätter liest und wie man sie in echten Systemen zum Laufen bringt. Geschrieben von den Ingenieuren, die OPUS-Geräte entwickeln und kalibrieren.',
    all: 'Alle Artikel', categories: 'Kategorien', read: 'Artikel lesen', min: 'Min. Lesezeit', updated: 'Aktualisiert', published: 'Veröffentlicht',
    author: 'OPUS Embedded Engineering-Team', toc: 'In diesem Artikel', related: 'Passende Produkte', more: 'Weitere Artikel',
    catEyebrow: 'Kategorie', back: 'Alle Artikel', share: 'Fragen zu diesem Thema?', shareText: 'Unsere Ingenieure beantworten technische Fragen per E-Mail, meist innerhalb eines Tages.', ask: 'Ingenieur fragen',
    dateLocale: 'de-DE', empty: 'In dieser Kategorie gibt es noch keine Artikel.', soon: 'Neue Artikel folgen in Kürze.',
  },
} satisfies Record<Lang, Record<string, string>>;

export async function postsFor(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog', (p) => p.data.lang === lang && !p.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Language-neutral paths of every translation of a post, keyed by language. */
export async function postAlternates(key: string): Promise<Partial<Record<Lang, string>>> {
  const all = await getCollection('blog', (p) => p.data.key === key && !p.data.draft);
  return Object.fromEntries(all.map((p) => [p.data.lang, `/blog/${p.data.seoSlug}`]));
}

export const catAlternates = (key: CatKey) =>
  Object.fromEntries((Object.keys(CATEGORIES[key]) as Lang[]).map((l) => [l, `/blog/${CATEGORIES[key][l].slug}`])) as Record<Lang, string>;

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

export const fmtDate = (d: Date, lang: Lang) => d.toLocaleDateString(BLOG_UI[lang].dateLocale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
