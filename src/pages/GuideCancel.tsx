import { PageBody, PageHero } from '../components';
import type { Crumb } from '../site';

export const cancelPath = '/guides/cancel-subscriptions-android';
export const cancelCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: 'How to cancel subscriptions on Android', path: cancelPath }];
export const cancelHeadline = 'How to cancel subscriptions on Android';
export const cancelDescription = 'Step-by-step: cancel subscriptions billed through Google Play, cancel ones billed directly by a service, and make sure you are not charged again.';

export default function GuideCancel() {
  return <>
    <PageHero crumbs={cancelCrumbs} title={cancelHeadline}
      intro="How you cancel a subscription on Android depends on who bills you. Here is how to tell, and how to cancel in each case." />

    <PageBody as="article">
      <h2>First, check who bills you</h2>
      <p>Look at the receipt email or your card statement:</p>
      <ul>
        <li>If it says <strong>Google Play</strong> or <strong>Google</strong>, you signed up inside an Android app and cancel through Google Play.</li>
        <li>If it shows the <strong>service’s own name</strong>, you signed up on its website and cancel in your account there.</li>
        <li>If it is on your <strong>phone bill</strong> or another store, cancel with that company.</li>
      </ul>
      <p>Deleting an app does not cancel its subscription. You will keep being charged until you cancel.</p>

      <h2>Cancel a subscription billed through Google Play</h2>
      <ol className="steps">
        <li>Open the <strong>Google Play Store</strong> app.</li>
        <li>Tap your <strong>profile picture</strong> in the top right.</li>
        <li>Tap <strong>Payments &amp; subscriptions</strong>, then <strong>Subscriptions</strong>.</li>
        <li>Choose the subscription you want to cancel.</li>
        <li>Tap <strong>Cancel subscription</strong> and follow the steps.</li>
      </ol>
      <p>On a computer, go to <a href="https://play.google.com/store/account/subscriptions">play.google.com/store/account/subscriptions</a>, signed in with the same Google account, and choose <strong>Manage</strong> next to the subscription.</p>
      <p>Some apps offer to <strong>pause</strong> payments instead. That stops charges for a while, then restarts them automatically, so only choose it if you plan to come back.</p>

      <h3>Can’t find the subscription in Google Play?</h3>
      <ul>
        <li>Check you are signed in to the right Google account. Tap your profile picture to switch accounts.</li>
        <li>It may be billed directly by the service, or through the App Store if you signed up on an iPhone.</li>
      </ul>

      <h2>Cancel a subscription billed directly by the service</h2>
      <p>Google Play cannot cancel these. Sign in on the service’s website or app, open your account or billing settings, and look for <em>Cancel</em>, <em>Manage plan</em> or <em>Turn off auto-renew</em>. Some services hide the option behind an offer to stay. Keep going until you see a confirmation.</p>

      <h2>Cancelling a free trial</h2>
      <p>Cancel at least a day before the trial ends. Services differ in what happens next: some let you keep using the trial until its end date, while others end it straight away. If you want to finish the trial, check the service’s help page before you cancel.</p>

      <h2>After you cancel</h2>
      <ul>
        <li><strong>Keep the confirmation.</strong> Save the email or take a screenshot, in case you are charged anyway.</li>
        <li><strong>Check your next statement</strong> to make sure no new charge appears.</li>
        <li><strong>You usually keep access until the end of the period you paid for.</strong> Most services, including Google Play subscriptions, don’t refund the rest of the current month.</li>
      </ul>

      <h2>Make cancelling easier next time</h2>
      <p><a href="/">Recurr</a> keeps a list of what you pay for and reminds you before each renewal, so you can cancel before the next charge rather than after it. Each subscription has a <em>How to cancel</em> section with a direct link for many popular services, plus the Google Play and App Store subscription pages. Once you have cancelled, tap “I cancelled it”: Recurr turns off the reminder, stops counting the subscription in your totals and shows how much you have saved since.</p>
      <p>Not sure what you are paying for? Start with <a href="/guides/how-to-track-subscriptions">how to track your subscriptions</a>.</p>
    </PageBody>
  </>;
}
