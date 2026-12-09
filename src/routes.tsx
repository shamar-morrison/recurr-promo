import type { ComponentType } from 'react';
import { appLd, articleLd, breadcrumbLd, websiteLd, type JsonLd, type PageMeta } from './site';
import Home, { homeFaq } from './pages/Home';
import BillReminders, { billRemindersCrumbs, billRemindersFaq } from './pages/BillReminders';
import FreeTrialTracker, { freeTrialCrumbs, freeTrialFaq } from './pages/FreeTrialTracker';
import Calculator, { calculatorCrumbs } from './pages/Calculator';
import Guides, { guidesCrumbs } from './pages/Guides';
import GuideTrack, { trackCrumbs, trackDescription, trackHeadline, trackPath } from './pages/GuideTrack';
import GuideCancel, { cancelCrumbs, cancelDescription, cancelHeadline, cancelPath } from './pages/GuideCancel';
import NotFound from './pages/NotFound';
import { Privacy, privacyCrumbs, privacyPath, Terms, termsCrumbs, termsPath } from './pages/Legal';

const faqLd = (items: { q: string; a: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export interface SiteRoute extends PageMeta { Component: ComponentType }

export const routes: SiteRoute[] = [
  {
    path: '/', Component: Home,
    title: 'Recurr: Subscription Tracker & Bill Reminder App for Android',
    socialTitle: 'Recurr — Track every subscription in one place.',
    description: 'Track subscriptions, free trials and recurring bills in one place. Get reminded before every renewal and see what you spend each month and year.',
    jsonLd: [websiteLd, appLd, faqLd(homeFaq)],
  },
  {
    path: '/bill-reminders', Component: BillReminders,
    title: 'Subscription & Bill Reminder App for Android | Recurr',
    description: 'Get reminded from one day to one month before each subscription or bill renews, at the time you choose. Snooze reminders and get a weekly summary.',
    jsonLd: [breadcrumbLd(billRemindersCrumbs), faqLd(billRemindersFaq)],
  },
  {
    path: '/free-trial-tracker', Component: FreeTrialTracker,
    title: 'Free Trial Tracker: Cancel Before You’re Charged | Recurr',
    description: 'Track every free trial’s end date and get reminded before the first charge. Recurr is a free trial tracker and subscription manager for Android.',
    jsonLd: [breadcrumbLd(freeTrialCrumbs), faqLd(freeTrialFaq)],
  },
  {
    path: '/subscription-cost-calculator', Component: Calculator,
    title: 'Subscription Cost Calculator: Monthly & Yearly Totals | Recurr',
    description: 'Free subscription calculator. Add weekly, monthly and yearly subscriptions and see what they cost per month, per year and per day.',
    jsonLd: [breadcrumbLd(calculatorCrumbs), {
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
    description: 'The terms of service for Recurr, the subscription tracker and bill reminder app for Android.',
    jsonLd: [breadcrumbLd(termsCrumbs)],
  },
];

export const notFoundRoute: SiteRoute = {
  path: '/404', Component: NotFound, noindex: true,
  title: 'Page not found | Recurr',
  description: 'This page doesn’t exist. Head back to Recurr, the subscription tracker and bill reminder for Android.',
};
