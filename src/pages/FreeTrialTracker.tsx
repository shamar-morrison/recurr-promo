import { Faq, PageBody, PageHero, PhoneFigure } from '../components';
import type { Crumb } from '../site';

export const freeTrialCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Free trial tracker', path: '/free-trial-tracker' }];

export const freeTrialFaq = [
  { q: 'Does Recurr cancel the trial for me?', a: 'No. Only the service, or the store that bills you, can cancel a trial. Recurr reminds you before the first charge and links to where you cancel.' },
  { q: 'What happens if I keep the subscription after the trial?', a: 'Nothing extra to do. When the trial ends, Recurr tracks it as a regular subscription from that date, with its price counted in your totals.' },
  { q: 'Can I pause a trial instead of cancelling?', a: 'Pausing a trial in Recurr won’t stop the service from charging you when the trial ends, and Recurr warns you about that. To avoid the charge, cancel with the service, then mark the trial as cancelled in Recurr.' },
  { q: 'Does cancelling a trial end my access straight away?', a: 'It depends on the service. Some let you use the trial until its end date after you cancel, while others end it immediately. Check the service’s cancellation page before you cancel.' },
];

export default function FreeTrialTracker() {
  return <>
    <PageHero crumbs={freeTrialCrumbs}
      title={<>Free trial tracker. <span className="heading-accent">Cancel in time.</span></>}
      intro="Recurr tracks each free trial’s end date and reminds you before the first charge, so a trial you forgot about never turns into a payment you didn’t want." />

    <PageBody>
      <h2>Why free trials catch people out</h2>
      <p>Most free trials ask for a card up front and turn into a paid subscription automatically. The end date is rarely somewhere you will see it again, trials of different lengths overlap, and the first charge is often the full monthly or yearly price. Writing the date down helps, but only if you look at it at the right moment.</p>

      <h2>Track a free trial in Recurr</h2>
      <ol className="steps">
        <li><strong>Add the subscription</strong> as you would any other, with the price you will pay after the trial.</li>
        <li><strong>Turn on Free trial</strong> and enter when the trial started and how long it lasts. Recurr works out the day the trial ends and the first charge is taken.</li>
        <li><strong>Choose your reminder.</strong> Recurr sends a notification such as “Duolingo Plus free trial ends tomorrow. You’ll be charged $9.99 on 14 Jan. Cancel before then if you don’t want to keep it.”</li>
        <li><strong>Decide.</strong> Keep it, and Recurr tracks it as a regular subscription. Cancel it, tap “I cancelled this trial”, and it stops counting toward your spending.</li>
      </ol>
      <PhoneFigure image={210} alt="Recurr subscriptions list with the monthly total"
        caption="Trials sit in your subscriptions list with everything else you pay for." />

      <h2>Built-in checks</h2>
      <ul>
        <li><strong>Still using it?</strong> Recurr asks about upcoming trials and renewals, with a one-tap answer: keep it, not anymore, or later.</li>
        <li><strong>Weekly summary.</strong> Trials that end in the coming week are listed with your other charges and marked “trial ends”.</li>
        <li><strong>Budget view.</strong> Your budget shows how much of your monthly total comes from trials, so you can see what they will cost once they turn paid.</li>
      </ul>

      <h2>Tips for every free trial</h2>
      <ul>
        <li>Add the trial to Recurr the moment you sign up. That is when you know the start date and the price.</li>
        <li>Set the reminder at least a day before the trial ends. Some services charge early in the day.</li>
        <li>Check who bills you. A trial started inside an Android app is usually billed by Google Play, so you cancel it there. See <a href="/guides/cancel-subscriptions-android">how to cancel subscriptions on Android</a>.</li>
        <li>Keep the confirmation email after you cancel, in case you are charged anyway.</li>
      </ul>

      <h2>Questions about free trials</h2>
      <Faq items={freeTrialFaq} />

      <p className="more-reading">Recurr also reminds you about regular renewals. See <a href="/bill-reminders">how bill reminders work</a>.</p>
    </PageBody>
  </>;
}
