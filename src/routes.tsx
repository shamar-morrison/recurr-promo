import type { ComponentType } from 'react';
import { appLd, articleLd, breadcrumbLd, calculatorPaths, homePaths, languages, websiteLd, type JsonLd, type Lang, type PageMeta, type TranslatedMeta } from './site';
import Home from './pages/Home';
import BillReminders, { billRemindersCrumbs, billRemindersFaq } from './pages/BillReminders';
import FreeTrialTracker, { freeTrialCrumbs, freeTrialFaq } from './pages/FreeTrialTracker';
import Calculator from './pages/Calculator';
import Guides, { guidesCrumbs } from './pages/Guides';
import GuideTrack, { trackCrumbs, trackDescription, trackHeadline, trackPath } from './pages/GuideTrack';
import GuideCancel, { cancelCrumbs, cancelDescription, cancelHeadline, cancelPath } from './pages/GuideCancel';
import NotFound from './pages/NotFound';
import { calculatorText } from './text/calculator';
import { de } from './text/de';
import { fr } from './text/fr';
import { homeText } from './text/home';
import { it } from './text/it';
import { pt } from './text/pt';
import { Privacy, privacyCrumbs, privacyPath, Terms, termsCrumbs, termsPath } from './pages/Legal';

const faqLd = (items: { q: string; a: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export interface SiteRoute extends PageMeta { Component: ComponentType }

/** The home page and calculator in one language other than English. */
function translatedRoutes(lang: Lang, updated: string, meta: TranslatedMeta): SiteRoute[] {
  const { crumbs } = calculatorText[lang];
  return [
    { path: homePaths[lang], Component: Home, ...meta.home, updated, jsonLd: [appLd(lang), faqLd(homeText[lang].faq)] },
    {
      path: calculatorPaths[lang], Component: Calculator, ...meta.calculator, updated,
      jsonLd: [breadcrumbLd(crumbs), {
        '@context': 'https://schema.org', '@type': 'WebApplication', name: crumbs[1].name, inLanguage: languages[lang].tag,
        applicationCategory: 'FinanceApplication', operatingSystem: 'Any', browserRequirements: meta.requiresJavaScript,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }],
    },
  ];
}

export const routes: SiteRoute[] = [
  {
    path: '/', Component: Home,
    title: 'Subscription Tracker for Android: No Bank Login | Recurr',
    socialTitle: 'Recurr — Track every subscription in one place.',
    description: 'Recurr is a subscription manager for Android. Get reminded before renewals and free trials charge you, and see what you spend. No bank account to link.',
    updated: '2026-12-26',
    jsonLd: [websiteLd, appLd('en'), faqLd(homeText.en.faq)],
  },
  {
    path: '/bill-reminders', Component: BillReminders,
    title: 'Subscription & Bill Reminder App | Recurr',
    description: 'Get reminded from one day to one month before each subscription or bill renews, at the time you choose. Snooze reminders and get a weekly summary.',
    jsonLd: [breadcrumbLd(billRemindersCrumbs), faqLd(billRemindersFaq)],
  },
  {
    path: '/free-trial-tracker', Component: FreeTrialTracker,
    title: 'Free Trial Tracker: Cancel Before You’re Charged | Recurr',
    description: 'Track every free trial’s end date and get reminded before the first charge. Recurr is a free trial tracker and subscription manager.',
    jsonLd: [breadcrumbLd(freeTrialCrumbs), faqLd(freeTrialFaq)],
  },
  {
    path: '/subscription-cost-calculator', Component: Calculator,
    title: 'Subscription Cost Calculator: Monthly & Yearly Totals | Recurr',
    description: 'Free subscription calculator. Add weekly, monthly and yearly subscriptions and see what they cost per month, per year and per day.',
    jsonLd: [breadcrumbLd(calculatorText.en.crumbs), {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Subscription cost calculator',
      applicationCategory: 'FinanceApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    }],
  },
  {
    path: '/guides', Component: Guides,
    title: 'Subscription Guides: Track, Manage & Cancel | Recurr',
    description: 'Practical guides to finding, tracking and cancelling your subscriptions, plus a free subscription cost calculator.',
    jsonLd: [breadcrumbLd(guidesCrumbs)],
  },
  {
    path: trackPath, Component: GuideTrack,
    title: 'How to Track Your Subscriptions (5 Steps) | Recurr',
    description: trackDescription,
    jsonLd: [breadcrumbLd(trackCrumbs), articleLd({ path: trackPath, headline: trackHeadline, description: trackDescription })],
  },
  {
    path: cancelPath, Component: GuideCancel,
    title: 'How to Cancel Subscriptions on Android (Google Play) | Recurr',
    description: cancelDescription,
    jsonLd: [breadcrumbLd(cancelCrumbs), articleLd({ path: cancelPath, headline: cancelHeadline, description: cancelDescription })],
  },
  {
    path: privacyPath, Component: Privacy,
    title: 'Privacy Policy | Recurr',
    description: 'How the Recurr subscription tracker collects, uses and protects your information, and how to delete your Recurr account and data.',
    jsonLd: [breadcrumbLd(privacyCrumbs)],
  },
  {
    path: termsPath, Component: Terms,
    title: 'Terms of Service | Recurr',
    description: 'The terms of service for Recurr, the subscription tracker and bill reminder app.',
    jsonLd: [breadcrumbLd(termsCrumbs)],
  },
  ...translatedRoutes('es', '2026-12-28', {
    home: {
      title: 'Gestor de suscripciones para Android | Recurr',
      socialTitle: 'Recurr: todas tus suscripciones en un solo lugar.',
      description: 'Lleva el control de tus pagos recurrentes con Recurr. Recibe avisos antes de cada renovación y mira cuánto gastas, sin vincular tu cuenta bancaria.',
    },
    calculator: {
      title: 'Calculadora de gastos en suscripciones: mes y año | Recurr',
      description: 'Calculadora de suscripciones gratis. Suma tus planes semanales, mensuales y anuales y descubre cuánto te cuestan al mes, al año y al día.',
    },
    requiresJavaScript: 'Requiere JavaScript',
  }),
  ...translatedRoutes('pt', '2026-12-28', pt.meta),
  ...translatedRoutes('fr', '2026-12-28', fr.meta),
  ...translatedRoutes('de', '2026-12-28', de.meta),
  ...translatedRoutes('it', '2026-12-28', it.meta),
];

export const notFoundRoute: SiteRoute = {
  path: '/404', Component: NotFound, noindex: true,
  title: 'Page not found | Recurr',
  description: 'This page doesn’t exist. Head back to Recurr, the subscription tracker and bill reminder app.',
};
