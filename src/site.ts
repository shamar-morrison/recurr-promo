export const SITE_URL = 'https://recurr.shamar.online';
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.horizon.recurr';
export const SOCIAL_IMAGE = `${SITE_URL}/recurr-social.png`;
export const SOCIAL_IMAGE_ALT =
  'Recurr subscription overview and renewal calendar on two phones beside the headline Track every subscription in one place.';
export const PUBLISHED = '2026-12-08';

export type JsonLd = Record<string, unknown>;

export interface PageMeta {
  /** Path without a trailing slash, e.g. `/guides/how-to-track-subscriptions`. */
  path: string;
  /** The full <title>. Keep under about 60 characters. */
  title: string;
  /** Meta description. Keep under about 160 characters. */
  description: string;
  /** Headline for link previews; defaults to the title. */
  socialTitle?: string;
  /** Date of the last significant content change (YYYY-MM-DD), for the sitemap's lastmod. */
  updated?: string;
  /** Keep the page out of search results and the sitemap. */
  noindex?: boolean;
  jsonLd?: JsonLd[];
}

export const pageUrl = (path: string) => SITE_URL + (path === '/' ? '/' : path);

export interface Crumb { name: string; path: string }

export function breadcrumbLd(crumbs: Crumb[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: pageUrl(c.path) })),
  };
}

export function articleLd(meta: { path: string; headline: string; description: string }): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: meta.headline,
    description: meta.description,
    mainEntityOfPage: pageUrl(meta.path),
    image: SOCIAL_IMAGE,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { '@type': 'Organization', name: 'Recurr', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Recurr', url: SITE_URL, logo: `${SITE_URL}/recurr.png` },
  };
}

export const appLd: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Recurr: Subscription Manager',
  alternateName: 'Recurr',
  description:
    'Subscription tracker and manager for Android. Get reminded before renewals and free trials charge you, and track recurring spending without linking a bank account.',
  operatingSystem: 'ANDROID',
  applicationCategory: 'FinanceApplication',
  url: SITE_URL + '/',
  downloadUrl: PLAY_URL,
  installUrl: PLAY_URL,
  image: `${SITE_URL}/recurr.png`,
  screenshot: SOCIAL_IMAGE,
  inLanguage: ['en', 'es', 'pt', 'fr', 'de'],
  featureList: ['Renewal reminders', 'Free trial reminders', 'Monthly and yearly spending totals', 'Renewal calendar', 'Payment history', 'Monthly budget'],
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export const websiteLd: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Recurr',
  url: SITE_URL + '/',
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Keep "</script>" in JSON strings from ending the tag early.
const json = (data: JsonLd) => JSON.stringify(data).replace(/</g, '\\u003c');

/** The tags that differ per page, inserted into index.html at build time. */
export function headTags(meta: PageMeta): string {
  const url = pageUrl(meta.path);
  const social = meta.socialTitle ?? meta.title;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.path.startsWith('/guides/') ? 'article' : 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(social)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:title" content="${esc(social)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    ...(meta.jsonLd ?? []).map((d) => `<script type="application/ld+json">${json(d)}</script>`),
  ];
  return tags.join('\n    ');
}
