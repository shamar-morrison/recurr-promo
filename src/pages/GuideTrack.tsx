import { PageBody, PageHero } from '../components';
import type { Crumb } from '../site';

export const trackPath = '/guides/how-to-track-subscriptions';
export const trackCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: 'How to track your subscriptions', path: trackPath }];
export const trackHeadline = 'How to track your subscriptions';
export const trackDescription = 'Find every subscription you pay for, work out the monthly and yearly cost, and get reminded before renewals. A five-step guide.';

export default function GuideTrack() {
  return <>
    <PageHero crumbs={trackCrumbs} title={trackHeadline}
      intro="Subscriptions are easy to start and easy to forget. This guide shows you how to find every one you pay for, see what they really cost, and stay ahead of each renewal." />

    <PageBody as="article">
      <nav className="toc" aria-label="In this guide"><h2>In this guide</h2><ol>
        <li><a href="#find">Find every subscription</a></li>
        <li><a href="#record">Write down the details</a></li>
        <li><a href="#cost">Work out the real cost</a></li>
        <li><a href="#remind">Set reminders before renewals</a></li>
        <li><a href="#review">Review them regularly</a></li>
      </ol></nav>

      <h2 id="find">1. Find every subscription</h2>
      <p>Most people underestimate how many subscriptions they have, because they are billed in different places. Check each of these:</p>
      <ul>
        <li><strong>Bank and card statements.</strong> Go back a full twelve months, not just the last one, so you catch yearly renewals. Look for the same amount from the same company at regular intervals.</li>
        <li><strong>Google Play.</strong> In the Play Store app, tap your profile picture, then <em>Payments &amp; subscriptions</em>, then <em>Subscriptions</em>. You can also visit <a href="https://play.google.com/store/account/subscriptions">play.google.com/store/account/subscriptions</a>.</li>
        <li><strong>App Store.</strong> On an iPhone or iPad, open <em>Settings</em>, tap your name, then <em>Subscriptions</em>.</li>
        <li><strong>PayPal and other wallets.</strong> PayPal lists recurring payments under <em>Settings</em> › <em>Payments</em> › <em>Manage automatic payments</em>.</li>
        <li><strong>Your email.</strong> Search for “receipt”, “renewal”, “subscription”, “trial” and “your plan”. This finds services billed to an old card too.</li>
        <li><strong>Your phone bill.</strong> Some subscriptions are added to your mobile phone bill instead of a card.</li>
      </ul>

      <h2 id="record">2. Write down the details</h2>
      <p>For each subscription, note:</p>
      <ul>
        <li>the name and the price, in the currency you pay in</li>
        <li>how often you pay: weekly, monthly, every few months or yearly</li>
        <li>the next payment date</li>
        <li>who bills you (the service itself, Google Play, the App Store or your phone company), because that is where you cancel</li>
        <li>whether it is a free trial, and when the trial ends</li>
        <li>whether you share it, and what your share is</li>
      </ul>
      <p>A spreadsheet works if you will keep it up to date. A subscription tracker app does the date maths for you and moves each renewal forward automatically.</p>

      <h2 id="cost">3. Work out the real cost</h2>
      <p>Monthly, yearly and weekly prices are hard to compare. Convert each one to a yearly cost, add them up, and divide by 12 for a monthly figure. Small weekly charges add up fastest: $2.99 a week is almost $156 a year.</p>
      <p>The <a href="/subscription-cost-calculator">subscription cost calculator</a> does this for you. Seeing the yearly total is usually what makes people cancel the ones they don’t use.</p>

      <h2 id="remind">4. Set reminders before renewals</h2>
      <p>Knowing what you pay is only half of it. The other half is hearing about a charge before it happens, while you can still cancel. Set a reminder a few days before monthly renewals and two weeks to a month before yearly ones. For free trials, set one a day or two before the trial ends.</p>

      <h2 id="review">5. Review them regularly</h2>
      <p>Once a month, look through your list and ask:</p>
      <ul>
        <li>Did I use this in the last month?</li>
        <li>Has the price gone up since I signed up?</li>
        <li>Am I paying for two services that do the same thing?</li>
        <li>Would the yearly plan be cheaper for something I’ll keep?</li>
      </ul>
      <p>When you cancel something, make sure you cancel with whoever bills you. Our guide to <a href="/guides/cancel-subscriptions-android">cancelling subscriptions on Android</a> covers Google Play and services that bill you directly.</p>

      <h2>Tracking subscriptions with Recurr</h2>
      <p><a href="/">Recurr</a> is a free subscription tracker for Android that handles steps 2 to 5 for you:</p>
      <ul>
        <li>Pick from more than 130 ready-made services, add your own, or import a CSV file.</li>
        <li>See your monthly and yearly total, in any currency, with a breakdown by category.</li>
        <li>Get <a href="/bill-reminders">reminders before each renewal</a>, and before <a href="/free-trial-tracker">free trials end</a>.</li>
        <li>See every due date on a calendar, and check past payments and price changes for each subscription.</li>
        <li>When you cancel, tap “I cancelled it”. Recurr stops counting it and shows what you have saved since.</li>
      </ul>
    </PageBody>
  </>;
}
