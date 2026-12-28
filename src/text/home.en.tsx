import { FiCalendar, FiLayers, FiPieChart, FiClock, FiBell, FiGift, FiTarget, FiGlobe, FiUsers, FiXCircle, FiMail, FiRepeat, FiLock, FiZap, FiBarChart2, FiPaperclip, FiDownload, FiUpload, FiShield } from 'react-icons/fi';
import type { HomeText } from './home';

export const homeEn: HomeText = {
  heroTitle: <>Subscription tracker <em>for Android.</em></>,
  heroText: 'Recurr is a subscription manager that reminds you before renewals and free trial charges, and adds up what you spend each month and year. There’s no bank account to link.',
  heroNote: 'Free to download. Premium is a one-time purchase.',
  calendarAlt: 'Recurr renewal calendar screen',
  listAlt: 'Recurr subscriptions list screen',

  showcaseTitle: <>Your subscriptions,<br /><span className="heading-accent">in focus.</span></>,
  showcaseAlt: name => `Recurr ${name} screen`,
  showcase: [
    { name: 'Subscriptions', text: 'See your monthly total and the services behind it, all in one list.', image: 210, icon: FiLayers },
    { name: 'Renewal calendar', text: 'Pick a day to see which payments are coming up and how much is due.', image: 206, icon: FiCalendar },
    { name: 'Spending insights', text: 'Compare your spending by category and see what it adds up to over a year.', image: 208, icon: FiPieChart },
    { name: 'Payment history', text: 'Open a subscription to check past payments, total spending, and the next charge.', image: 209, icon: FiClock },
  ],

  noBankTitle: <>Track subscriptions without <span className="heading-accent">linking a bank account.</span></>,
  noBankText: 'Some trackers read your transactions to find what you pay for. With Recurr, you add each subscription yourself and decide what it knows.',
  noBankLink: [
    { icon: FiLayers, name: 'Add what you pay for', text: 'Choose from more than 130 ready-made services, add your own, or import a CSV file. Each one takes a price, a billing cycle and a next payment date.', link: { href: '/guides/how-to-track-subscriptions', label: 'How to find and track your subscriptions' } },
    { icon: FiPieChart, name: 'See what it adds up to', text: 'Recurr turns weekly, monthly and yearly prices into one monthly and yearly total, and breaks your spending down by category.', link: { href: '/subscription-cost-calculator', label: 'Try the subscription cost calculator' } },
    { icon: FiShield, name: 'Keep your bank out of it', text: 'There is no bank login to enter. Recurr works from the subscriptions you add, so it never sees your balance or your transactions.', link: { href: '/privacy', label: 'Read the privacy policy' } },
  ],

  moreTitle: <>Stay ahead of <span className="heading-accent">every renewal.</span></>,
  moreText: 'Recurr is built around one question: what is about to charge you? Everything else helps you answer it.',
  moreFeatures: [
    { icon: FiBell, name: 'Renewal reminders', text: 'Get a notification from one day to one month before each charge, at the hour you choose. Snooze it if you need more time.', link: { href: '/bill-reminders', label: 'How bill reminders work' } },
    { icon: FiGift, name: 'Free trial alerts', text: 'Add a trial with its end date and Recurr reminds you before the first charge, so a trial never turns into a surprise payment.', link: { href: '/free-trial-tracker', label: 'How to track a free trial' } },
    { icon: FiTarget, name: 'Budgets', text: 'Set a monthly budget for your subscriptions and see how close you are. Premium adds a budget for each category.' },
    { icon: FiGlobe, name: 'Any currency', text: 'Track each subscription in the currency you pay in, from more than 60 options, and see your totals in your own.' },
    { icon: FiUsers, name: 'Split costs', text: 'Share a family or group plan? Split it equally or by percentage, and your totals count only your share.' },
    { icon: FiXCircle, name: 'Help cancelling', text: 'Done with a service? Recurr links to where you cancel it, including the Google Play and App Store subscription pages.', link: { href: '/guides/cancel-subscriptions-android', label: 'How to cancel subscriptions on Android' } },
    { icon: FiMail, name: 'Weekly summary', text: 'One notification with the week’s charges and their total. Weeks with nothing due are skipped.' },
    { icon: FiRepeat, name: 'Import and export', text: 'Bring subscriptions in from a CSV file. Premium exports to CSV or Markdown and adds charges to your calendar.' },
    { icon: FiLock, name: 'App lock', text: 'Require your fingerprint, face or device passcode to open Recurr.' },
  ],

  pricingTitle: <>A subscription tracker that<br /><span className="heading-accent">isn’t a subscription.</span></>,
  pricingText: 'Start free. If you want more, Premium is a single payment that is yours to keep.',
  free: { name: 'Free', price: '$0', note: 'Everything you need to get started.', button: 'Get it on Google Play' },
  freePlan: [
    { icon: FiLayers, text: 'All your subscriptions in one list' },
    { icon: FiCalendar, text: 'Renewal calendar' },
    { icon: FiPieChart, text: 'Monthly and yearly spending insights' },
    { icon: FiBell, text: 'Renewal and free trial reminders' },
    { icon: FiTarget, text: 'An overall monthly budget' },
    { icon: FiUpload, text: 'Import from a CSV file' },
  ],
  premium: { badge: 'Lifetime', price: '$4.99', note: 'Pay once. No subscription, no renewals.', button: 'Download Recurr', includes: 'Everything in Free, plus:' },
  premiumPlan: [
    { icon: FiZap, text: 'Unlimited subscriptions' },
    { icon: FiBell, text: 'Unlimited reminders' },
    { icon: FiBarChart2, text: 'Detailed reports and trends' },
    { icon: FiTarget, text: 'A budget for each category' },
    { icon: FiPaperclip, text: 'Receipts and files on every charge' },
    { icon: FiDownload, text: 'Export to CSV or Markdown' },
    { icon: FiCalendar, text: 'Charges in Google, Apple or Outlook Calendar' },
  ],

  faqTitle: 'Questions, answered.',
  faq: [
    { q: 'Is Recurr free?', a: 'Yes. Recurr is free to download and use. Premium is a one-time purchase, not a subscription, and unlocks unlimited subscriptions and reminders, category budgets, detailed reports, receipts, data export and calendar export.' },
    { q: 'Does Recurr connect to my bank account?', a: 'No. Recurr never asks for bank logins. You add subscriptions yourself, either from more than 130 ready-made services or as your own custom entries, or you import them from a CSV file.' },
    { q: 'How do subscription reminders work?', a: 'For each subscription, choose when you want to hear about the next charge: one, two or three days before, one or two weeks before, or one month before. You also choose the hour, and you can snooze a reminder from the reminders list.' },
    { q: 'Can Recurr track free trials?', a: 'Yes. Mark a subscription as a free trial, enter when it started and how long it lasts, and Recurr reminds you before the first charge. Once the trial ends, it is tracked as a regular subscription.' },
    { q: 'Can I track subscriptions in different currencies?', a: 'Yes. Each subscription keeps its own currency, and your totals are shown in the currency you choose.' },
    { q: 'Does Recurr cancel subscriptions for me?', a: 'No. You cancel with the service itself. Recurr links you to the right place: a direct cancellation page for many popular services, or the Google Play or App Store subscription pages when you are billed there.' },
    { q: 'Is Recurr available on iPhone?', a: 'Recurr is available on Android through Google Play. An App Store version is coming soon.' },
    { q: 'Is my data private?', a: 'Recurr does not share your data with third parties. Data is encrypted in transit, your subscriptions sync to your account so you can use them on another device, and you can delete your account and data at any time. You can also lock the app with your fingerprint, face or passcode.' },
  ],
  moreReading: <>New to tracking subscriptions? Read <a href="/guides/how-to-track-subscriptions">how to track your subscriptions</a>, add up your current ones with the <a href="/subscription-cost-calculator">subscription cost calculator</a>, or see <a href="/guides/cancel-subscriptions-android">how to cancel subscriptions on Android</a>.</>,
};
