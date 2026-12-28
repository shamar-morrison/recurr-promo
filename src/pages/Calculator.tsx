import { useId, useState, useSyncExternalStore } from 'react';
import { FiPlus, FiX } from 'react-icons/fi';
import { PageBody, PageHero, useLang } from '../components';
import { parsePrice } from '../price';
import type { Lang } from '../site';
import { calculatorText, type CycleId } from '../text/calculator';

const cycles: { id: CycleId; perYear: number }[] = [
  { id: 'weekly', perYear: 52 },
  { id: 'biweekly', perYear: 26 },
  { id: 'monthly', perYear: 12 },
  { id: 'quarterly', perYear: 4 },
  { id: 'semiannual', perYear: 2 },
  { id: 'yearly', perYear: 1 },
];
interface Row { key: number; name: string; price: string; cycle: CycleId }

const neverChanges = () => () => {};
/**
 * Formats amounts. Countries that share a language can differ (1.234,50 in Spain,
 * 1,234.50 in Mexico; 1.234,50 in Germany, 1’234.50 in Switzerland), so a page follows
 * the browser's region when its language matches. Spanish also follows English browsers,
 * for Spanish speakers in the US. The pre-rendered page uses the first tag below.
 */
const numberFormats: Record<Lang, [tag: string, follow?: RegExp]> = {
  en: ['en-US'], es: ['es', /^(es|en)\b/], pt: ['pt-BR', /^pt\b/], fr: ['fr-FR', /^fr\b/], de: ['de-DE', /^de\b/], it: ['it-IT', /^it\b/],
};
function useMoney(lang: Lang) {
  const [tag, follow] = numberFormats[lang];
  const region = useSyncExternalStore(neverChanges, () => follow?.test(navigator.language) ? navigator.language : tag, () => tag);
  return new Intl.NumberFormat(region, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function CalculatorTool() {
  const lang = useLang();
  const t = calculatorText[lang];
  const money = useMoney(lang);
  const starter: Row[] = [
    { key: 1, name: t.examples[0], price: money.format(15.49), cycle: 'monthly' },
    { key: 2, name: t.examples[1], price: money.format(11.99), cycle: 'monthly' },
    { key: 3, name: t.examples[2], price: money.format(29.99), cycle: 'yearly' },
  ];
  // Null until the first edit, so the example prices follow the visitor's number format.
  const [edited, setEdited] = useState<Row[] | null>(null);
  const [nextKey, setNextKey] = useState(starter.length + 1);
  const rows = edited ?? starter;
  const setRows = (change: (rows: Row[]) => Row[]) => setEdited(rs => change(rs ?? starter));
  const id = useId();
  const update = (key: number, patch: Partial<Row>) => setRows(rs => rs.map(r => r.key === key ? { ...r, ...patch } : r));
  const add = () => { setRows(rs => [...rs, { key: nextKey, name: '', price: '', cycle: 'monthly' }]); setNextKey(k => k + 1); };
  const perYear = (r: Row) => parsePrice(r.price, lang) * cycles.find(c => c.id === r.cycle)!.perYear;
  const yearly = rows.reduce((sum, r) => sum + perYear(r), 0);

  return <div className="calculator">
    <div className="calc-rows">
      <div className="calc-head" aria-hidden="true"><span>{t.subscription}</span><span>{t.price}</span><span>{t.billed}</span><span>{t.yearlyCost}</span><span /></div>
      {rows.map((r, i) => <div className="calc-row" key={r.key}>
        <label className="visually-hidden" htmlFor={`${id}-n${r.key}`}>{t.nameLabel(i + 1)}</label>
        <input id={`${id}-n${r.key}`} value={r.name} placeholder={t.namePlaceholder} onChange={e => update(r.key, { name: e.target.value })} />
        <label className="visually-hidden" htmlFor={`${id}-p${r.key}`}>{t.priceLabel(i + 1)}</label>
        <input id={`${id}-p${r.key}`} value={r.price} placeholder={money.format(0)} inputMode="decimal" onChange={e => update(r.key, { price: e.target.value })} />
        <label className="visually-hidden" htmlFor={`${id}-c${r.key}`}>{t.cycleLabel(i + 1)}</label>
        <select id={`${id}-c${r.key}`} value={r.cycle} onChange={e => update(r.key, { cycle: e.target.value as CycleId })}>
          {cycles.map(c => <option key={c.id} value={c.id}>{t.cycles[c.id]}</option>)}
        </select>
        <output data-label={t.yearlyInline} htmlFor={`${id}-p${r.key} ${id}-c${r.key}`}>{money.format(perYear(r))}</output>
        <button type="button" className="icon-button" onClick={() => setRows(rs => rs.filter(x => x.key !== r.key))} aria-label={t.remove(r.name, i + 1)}><FiX /></button>
      </div>)}
      <button type="button" className="add-row" onClick={add}><FiPlus /> {t.add}</button>
    </div>
    <div className="calc-totals" aria-live="polite">
      <div><span>{t.perMonth}</span><strong>{money.format(yearly / 12)}</strong></div>
      <div><span>{t.perYear}</span><strong>{money.format(yearly)}</strong></div>
      <div><span>{t.perDay}</span><strong>{money.format(yearly / 365)}</strong></div>
    </div>
  </div>;
}

export default function Calculator() {
  const t = calculatorText[useLang()];
  return <>
    <PageHero crumbs={t.crumbs} title={t.title} intro={t.intro} />

    <PageBody>
      <CalculatorTool />
      <p className="calc-note">{t.note}</p>

      {t.body}
    </PageBody>
  </>;
}
