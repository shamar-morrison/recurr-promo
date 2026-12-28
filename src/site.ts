export const SITE_URL = 'https://recurr.shamar.online';

/** Site languages. `tag` is the page's lang attribute, `play` the store listing's language. */
export const languages = {
  en: { name: 'English', tag: 'en', ogLocale: 'en_US', play: '' },
  es: { name: 'Español', tag: 'es', ogLocale: 'es_ES', play: 'es' },
  pt: { name: 'Português', tag: 'pt-BR', ogLocale: 'pt_BR', play: 'pt-BR' },
  fr: { name: 'Français', tag: 'fr', ogLocale: 'fr_FR', play: 'fr' },
  de: { name: 'Deutsch', tag: 'de', ogLocale: 'de_DE', play: 'de' },
  it: { name: 'Italiano', tag: 'it', ogLocale: 'it_IT', play: 'it' },
} as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.horizon.recurr';
/** The store listing, opened in the page's language. */
export const playUrl = (lang: Lang) => languages[lang].play ? `${PLAY_URL}&hl=${languages[lang].play}` : PLAY_URL;

/** Pages that exist in every language. Drives hreflang and the language switcher. */
export const homePaths: Record<Lang, string> = { en: '/', es: '/es', pt: '/pt', fr: '/fr', de: '/de', it: '/it' };
export const calculatorPaths: Record<Lang, string> = {
  en: '/subscription-cost-calculator',
  es: '/es/calculadora-de-suscripciones',
  pt: '/pt/calculadora-de-assinaturas',
  fr: '/fr/calculateur-d-abonnements',
  de: '/de/abo-kostenrechner',
  it: '/it/calcolatore-abbonamenti',
};
export const translationsOf = (path: string) => [homePaths, calculatorPaths].find((t) => Object.values(t).includes(path));
export const langOf = (path: string): Lang => langs.find((l) => l === path.split('/')[1]) ?? 'en';
export const htmlLang = (path: string) => languages[langOf(path)].tag;

export const SOCIAL_IMAGE = `${SITE_URL}/recurr-social.png`;
const socialImageAlt: Record<Lang, string> = {
  en: 'Recurr subscription overview and renewal calendar on two phones beside the headline Track every subscription in one place.',
  es: 'Resumen de suscripciones y calendario de renovaciones de Recurr en dos teléfonos, junto a un titular en inglés: Track every subscription in one place.',
  pt: 'Resumo de assinaturas e calendário de renovações do Recurr em dois celulares, ao lado de um título em inglês: Track every subscription in one place.',
  fr: 'Vue d’ensemble des abonnements et calendrier des renouvellements de Recurr sur deux téléphones, à côté d’un titre en anglais : Track every subscription in one place.',
  de: 'Abo-Übersicht und Verlängerungskalender von Recurr auf zwei Smartphones neben einer englischen Überschrift: Track every subscription in one place.',
  it: 'Riepilogo degli abbonamenti e calendario dei rinnovi di Recurr su due telefoni, accanto a un titolo in inglese: Track every subscription in one place.',
};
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

/** Titles and descriptions of a translation's two pages. */
export interface TranslatedMeta {
  home: { title: string; socialTitle: string; description: string };
  calculator: { title: string; description: string };
  requiresJavaScript: string;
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

const appText: Record<Lang, { description: string; features: string[] }> = {
  en: {
    description: 'Subscription tracker and manager for Android. Get reminded before renewals and free trials charge you, and track recurring spending without linking a bank account.',
    features: ['Renewal reminders', 'Free trial reminders', 'Monthly and yearly spending totals', 'Renewal calendar', 'Payment history', 'Monthly budget'],
  },
  es: {
    description: 'Gestor de suscripciones y control de pagos recurrentes para Android. Recibe un aviso antes de cada renovación y del fin de cada prueba gratis, sin vincular una cuenta bancaria.',
    features: ['Recordatorios de renovación', 'Avisos de pruebas gratis', 'Totales de gasto mensual y anual', 'Calendario de renovaciones', 'Historial de pagos', 'Presupuesto mensual'],
  },
  pt: {
    description: 'Gerenciador de assinaturas e controle de pagamentos recorrentes para Android. Receba um aviso antes de cada renovação e do fim de cada teste grátis, sem vincular uma conta bancária.',
    features: ['Lembretes de renovação', 'Avisos de testes grátis', 'Totais de gastos por mês e por ano', 'Calendário de renovações', 'Histórico de pagamentos', 'Orçamento mensal'],
  },
  fr: {
    description: 'Gestionnaire d’abonnements et suivi des paiements récurrents pour Android. Recevez un rappel avant chaque renouvellement et chaque fin d’essai gratuit, sans associer de compte bancaire.',
    features: ['Rappels de renouvellement', 'Rappels de fin d’essai gratuit', 'Total des dépenses par mois et par an', 'Calendrier des renouvellements', 'Historique des paiements', 'Budget mensuel'],
  },
  de: {
    description: 'Abo-Manager für Android. Lass dich vor jeder Verlängerung und vor dem Ende kostenloser Testphasen erinnern und behalte laufende Kosten im Blick, ohne dein Bankkonto zu verknüpfen.',
    features: ['Erinnerungen vor Verlängerungen', 'Erinnerungen vor dem Ende von Testphasen', 'Ausgaben pro Monat und Jahr', 'Verlängerungskalender', 'Zahlungsverlauf', 'Monatsbudget'],
  },
  it: {
    description: 'App per la gestione degli abbonamenti e dei pagamenti ricorrenti su Android. Ricevi un promemoria prima di ogni rinnovo e della fine di ogni prova gratuita, senza collegare un conto bancario.',
    features: ['Promemoria dei rinnovi', 'Avvisi per le prove gratuite', 'Totali di spesa mensili e annuali', 'Calendario dei rinnovi', 'Cronologia dei pagamenti', 'Budget mensile'],
  },
};

export const appLd = (lang: Lang): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Recurr: Subscription Manager',
  alternateName: 'Recurr',
  description: appText[lang].description,
  operatingSystem: 'ANDROID',
  applicationCategory: 'FinanceApplication',
  url: pageUrl(homePaths[lang]),
  downloadUrl: playUrl(lang),
  installUrl: playUrl(lang),
  image: `${SITE_URL}/recurr.png`,
  screenshot: SOCIAL_IMAGE,
  inLanguage: langs,
  featureList: appText[lang].features,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
});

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
  const socialTitle = meta.socialTitle ?? meta.title;
  const lang = langOf(meta.path);
  const pages = translationsOf(meta.path);
  const imageAlt = esc(socialImageAlt[lang]);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    ...(pages ? [...langs.map((l) => [l, pages[l]]), ['x-default', pages.en]] : []).map(([code, path]) =>
      `<link rel="alternate" hreflang="${code}" href="${pageUrl(path)}" />`),
    `<meta property="og:type" content="${meta.path.startsWith('/guides/') ? 'article' : 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${languages[lang].ogLocale}" />`,
    `<meta property="og:title" content="${esc(socialTitle)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:title" content="${esc(socialTitle)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    ...(meta.jsonLd ?? []).map((d) => `<script type="application/ld+json">${json(d)}</script>`),
  ];
  return tags.join('\n    ');
}
