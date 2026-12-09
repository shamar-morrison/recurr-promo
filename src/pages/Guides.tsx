import { FiArrowRight } from 'react-icons/fi';
import { PageBody, PageHero } from '../components';
import type { Crumb } from '../site';

export const guidesCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }];

export const guides = [
  {
    path: '/guides/how-to-track-subscriptions',
    title: 'How to track your subscriptions',
    summary: 'Find every subscription you pay for, work out what they cost each month and year, and stay ahead of renewals.',
  },
  {
    path: '/guides/cancel-subscriptions-android',
    title: 'How to cancel subscriptions on Android',
    summary: 'Cancel subscriptions billed through Google Play, directly by a service or by another store, and avoid paying again.',
  },
];

export default function Guides() {
  return <>
    <PageHero crumbs={guidesCrumbs}
      title={<>Get your subscriptions <span className="heading-accent">under control.</span></>}
      intro="Practical guides to finding, tracking and cancelling subscriptions, from the team behind Recurr." />
    <PageBody>
      <div className="guide-list">{guides.map(g => <article className="card" key={g.path}>
        <h2><a href={g.path}>{g.title}</a></h2>
        <p>{g.summary}</p>
        <a className="card-link" href={g.path} aria-hidden="true" tabIndex={-1}>Read the guide <FiArrowRight /></a>
      </article>)}
        <article className="card">
          <h2><a href="/subscription-cost-calculator">Subscription cost calculator</a></h2>
          <p>Add what you pay and how often, and see your subscriptions’ total cost per month, year and day.</p>
          <a className="card-link" href="/subscription-cost-calculator" aria-hidden="true" tabIndex={-1}>Open the calculator <FiArrowRight /></a>
        </article>
      </div>
    </PageBody>
  </>;
}
