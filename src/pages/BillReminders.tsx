import { Faq, PageBody, PageHero, PhoneFigure } from '../components';
import type { Crumb } from '../site';

export const billRemindersCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Bill reminders', path: '/bill-reminders' }];

export const billRemindersFaq = [
  { q: 'Why didn’t I get a reminder?', a: 'Recurr can only remind you if your phone allows it to send notifications. If a reminder didn’t arrive, check that notifications are turned on for Recurr in your phone’s settings. Recurr also lets you know in the app when notifications are off.' },
  { q: 'Can I get reminded about bills that aren’t subscriptions?', a: 'Yes. Any payment that repeats on a schedule works: rent, phone plans, insurance, gym memberships or loan repayments. Add it as a custom entry with its price, billing cycle and next payment date.' },
  { q: 'Can I change a reminder later?', a: 'Yes. Edit the subscription to change how far ahead you are reminded, or snooze a single reminder from the reminders list without changing the others.' },
  { q: 'How many reminders can I set?', a: 'The free plan includes reminders for your subscriptions. Premium, a one-time purchase, removes the limit so you can set as many as you need.' },
];

const leadTimes = [
  ['Monthly streaming, music and apps', '1 to 3 days before', 'Enough time to decide whether you still use it, without forgetting by the time it renews.'],
  ['Yearly plans and memberships', '2 weeks to 1 month before', 'Yearly charges are large and easy to forget. Some services need notice before the renewal date.'],
  ['Free trials', '1 to 3 days before the trial ends', 'Leaves time to cancel before the first charge, even if you are busy on the day.'],
  ['Rent, insurance and other bills', '1 week before', 'Gives you time to make sure the money is in the right account.'],
];

export default function BillReminders() {
  return <>
    <PageHero crumbs={billRemindersCrumbs}
      title={<>Bill reminders that arrive <span className="heading-accent">before the charge.</span></>}
      intro="Recurr tells you when a subscription or bill is about to renew, on the day and at the time you choose, so you can keep it, change it or cancel it while there is still time." />

    <PageBody>
      <h2>How Recurr reminds you</h2>
      <ol className="steps">
        <li><strong>Add the subscription or bill.</strong> Pick from more than 130 popular services or add your own. Enter the price, how often you pay (weekly, every two weeks, monthly, quarterly, every six months or yearly) and the next payment date.</li>
        <li><strong>Choose how far ahead.</strong> Get reminded 1, 2 or 3 days before, 1 or 2 weeks before, or 1 month before the charge.</li>
        <li><strong>Choose the time.</strong> Pick the hour that suits you, so reminders arrive when you can act on them rather than in the middle of the night.</li>
        <li><strong>Get the notification.</strong> Recurr tells you which subscription renews, when, and on what date. Reminders move forward with each billing cycle, so you set them once.</li>
      </ol>

      <h2>Pick the right lead time</h2>
      <p>The best time to be reminded depends on how much the charge is and how long it takes you to decide. As a starting point:</p>
      <div className="table-wrap"><table>
        <thead><tr><th scope="col">Type of payment</th><th scope="col">Remind me</th><th scope="col">Why</th></tr></thead>
        <tbody>{leadTimes.map(([type, when, why]) => <tr key={type}><th scope="row">{type}</th><td>{when}</td><td>{why}</td></tr>)}</tbody>
      </table></div>

      <h2>Snooze instead of forgetting</h2>
      <p>Not ready to decide? Snooze a reminder to a later date from the reminders list. For a free trial, Recurr won’t let you snooze past the day the trial ends, so you are still reminded before you are charged.</p>

      <h2>A weekly look ahead</h2>
      <p>Turn on the weekly summary to get one notification with the week’s charges and what they add up to. You choose the day and time it arrives. Weeks with nothing due are skipped, so the notification only shows up when there is something to know.</p>

      <h2>See every due date on a calendar</h2>
      <p>The renewal calendar shows which days have payments and how much is due. Tap a day to see the subscriptions behind it. With Premium, you can also add your upcoming charges to Google Calendar, Apple Calendar or Outlook.</p>
      <PhoneFigure image={206} alt="Recurr renewal calendar showing which days have payments this month"
        caption="The renewal calendar marks each day with a payment and shows the month’s total." />

      <h2>Questions about reminders</h2>
      <Faq items={billRemindersFaq} />

      <p className="more-reading">Trying something new? See how Recurr works as a <a href="/free-trial-tracker">free trial tracker</a>. Or start with <a href="/guides/how-to-track-subscriptions">how to track your subscriptions</a>.</p>
    </PageBody>
  </>;
}
