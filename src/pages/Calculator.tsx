import { useId, useState } from 'react';
import { FiPlus, FiX } from 'react-icons/fi';
import { PageBody, PageHero } from '../components';
import type { Crumb } from '../site';

export const calculatorCrumbs: Crumb[] = [{ name: 'Home', path: '/' }, { name: 'Subscription cost calculator', path: '/subscription-cost-calculator' }];

const cycles = [
  { id: 'weekly', label: 'Weekly', perYear: 52 },
  { id: 'biweekly', label: 'Every 2 weeks', perYear: 26 },
  { id: 'monthly', label: 'Monthly', perYear: 12 },
  { id: 'quarterly', label: 'Every 3 months', perYear: 4 },
  { id: 'semiannual', label: 'Every 6 months', perYear: 2 },
  { id: 'yearly', label: 'Yearly', perYear: 1 },
] as const;
type CycleId = (typeof cycles)[number]['id'];
interface Row { key: number; name: string; price: string; cycle: CycleId }

const starter: Row[] = [
  { key: 1, name: 'Video streaming', price: '15.49', cycle: 'monthly' },
  { key: 2, name: 'Music', price: '11.99', cycle: 'monthly' },
  { key: 3, name: 'Cloud storage', price: '29.99', cycle: 'yearly' },
];

const money = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const perYear = (r: Row) => {
  const price = Number.parseFloat(r.price);
  return Number.isFinite(price) && price > 0 ? price * cycles.find(c => c.id === r.cycle)!.perYear : 0;
};

function CalculatorTool() {
  const [rows, setRows] = useState<Row[]>(starter);
  const [nextKey, setNextKey] = useState(starter.length + 1);
  const id = useId();
  const update = (key: number, patch: Partial<Row>) => setRows(rs => rs.map(r => r.key === key ? { ...r, ...patch } : r));
  const add = () => { setRows(rs => [...rs, { key: nextKey, name: '', price: '', cycle: 'monthly' }]); setNextKey(k => k + 1); };
  const yearly = rows.reduce((sum, r) => sum + perYear(r), 0);

  return <div className="calculator">
    <div className="calc-rows">
      <div className="calc-head" aria-hidden="true"><span>Subscription</span><span>Price</span><span>Billed</span><span>Per year</span><span /></div>
      {rows.map((r, i) => <div className="calc-row" key={r.key}>
        <label className="visually-hidden" htmlFor={`${id}-n${r.key}`}>Subscription {i + 1} name</label>
        <input id={`${id}-n${r.key}`} value={r.name} placeholder="Name" onChange={e => update(r.key, { name: e.target.value })} />
        <label className="visually-hidden" htmlFor={`${id}-p${r.key}`}>Subscription {i + 1} price</label>
        <input id={`${id}-p${r.key}`} value={r.price} placeholder="0.00" inputMode="decimal" onChange={e => update(r.key, { price: e.target.value })} />
        <label className="visually-hidden" htmlFor={`${id}-c${r.key}`}>Subscription {i + 1} billing cycle</label>
        <select id={`${id}-c${r.key}`} value={r.cycle} onChange={e => update(r.key, { cycle: e.target.value as CycleId })}>
          {cycles.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <output htmlFor={`${id}-p${r.key} ${id}-c${r.key}`}>{money.format(perYear(r))}</output>
        <button type="button" className="icon-button" onClick={() => setRows(rs => rs.filter(x => x.key !== r.key))} aria-label={`Remove ${r.name || `subscription ${i + 1}`}`}><FiX /></button>
      </div>)}
      <button type="button" className="add-row" onClick={add}><FiPlus /> Add a subscription</button>
    </div>
    <div className="calc-totals" aria-live="polite">
      <div><span>Per month</span><strong>{money.format(yearly / 12)}</strong></div>
      <div><span>Per year</span><strong>{money.format(yearly)}</strong></div>
      <div><span>Per day</span><strong>{money.format(yearly / 365)}</strong></div>
    </div>
  </div>;
}

export default function Calculator() {
  return <>
    <PageHero crumbs={calculatorCrumbs}
      title={<>Subscription cost <span className="heading-accent">calculator.</span></>}
      intro="Add what you pay for and how often. The calculator converts weekly, monthly and yearly plans to the same scale, so you can see what your subscriptions cost each month, each year and each day." />

    <PageBody>
      <CalculatorTool />
      <p className="calc-note">Use any currency. Nothing you type leaves your browser.</p>

      <h2>How the totals are worked out</h2>
      <p>Each price is first turned into a yearly cost: a weekly price is multiplied by 52, every two weeks by 26, monthly by 12, every three months by 4 and every six months by 2. The yearly costs are added up, then divided by 12 for the monthly figure and by 365 for the daily one.</p>
      <p>That is why a yearly plan can look cheap at first. A $29.99 yearly plan is about $2.50 a month, but a $2.99 weekly plan is almost $13 a month.</p>

      <h2>What to do with the result</h2>
      <ul>
        <li><strong>Sort by yearly cost.</strong> The most expensive subscriptions are where cancelling or switching plans saves the most.</li>
        <li><strong>Look for overlap.</strong> Two video services, two cloud storage plans or a music plan included in another bundle are common places to save.</li>
        <li><strong>Check yearly versus monthly.</strong> If you will keep a service for a year anyway, its yearly plan is often cheaper. If you are unsure, monthly is easier to leave.</li>
        <li><strong>Split shared plans.</strong> If you share a family plan, count only your share.</li>
      </ul>

      <h2>Keep the total up to date</h2>
      <p>Prices change and new subscriptions creep in. <a href="/">Recurr</a> keeps this total for you, in any currency, and reminds you before each charge so you can decide in time. If you are starting from nothing, read <a href="/guides/how-to-track-subscriptions">how to track your subscriptions</a>.</p>
    </PageBody>
  </>;
}
