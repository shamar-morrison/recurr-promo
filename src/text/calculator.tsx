import type { ReactNode } from 'react';
import { PageLink } from '../components';
import type { Crumb, Lang } from '../site';
import { de } from './de';
import { fr } from './fr';
import { it } from './it';
import { pt } from './pt';

export type CycleId = 'weekly' | 'biweekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly';

export interface CalculatorText {
  crumbs: Crumb[];
  title: ReactNode; intro: string; note: string; body: ReactNode;
  cycles: Record<CycleId, string>;
  /** Names of the example rows: a video service, a music service and cloud storage. */
  examples: [string, string, string];
  subscription: string; price: string; billed: string; yearlyCost: string;
  /** Shown before each row's yearly cost on phones, where the column headings are hidden. */
  yearlyInline: string;
  nameLabel: (n: number) => string; priceLabel: (n: number) => string; cycleLabel: (n: number) => string;
  namePlaceholder: string; add: string; remove: (name: string, n: number) => string;
  perMonth: string; perYear: string; perDay: string;
}

const en: CalculatorText = {
  crumbs: [{ name: 'Home', path: '/' }, { name: 'Subscription cost calculator', path: '/subscription-cost-calculator' }],
  title: <>Subscription cost <span className="heading-accent">calculator.</span></>,
  intro: 'Add what you pay for and how often. The calculator converts weekly, monthly and yearly plans to the same scale, so you can see what your subscriptions cost each month, each year and each day.',
  note: 'Use any currency. Nothing you type leaves your browser.',
  cycles: { weekly: 'Weekly', biweekly: 'Every 2 weeks', monthly: 'Monthly', quarterly: 'Every 3 months', semiannual: 'Every 6 months', yearly: 'Yearly' },
  examples: ['Video streaming', 'Music', 'Cloud storage'],
  subscription: 'Subscription', price: 'Price', billed: 'Billed', yearlyCost: 'Per year', yearlyInline: 'Per year: ',
  nameLabel: n => `Subscription ${n} name`, priceLabel: n => `Subscription ${n} price`, cycleLabel: n => `Subscription ${n} billing cycle`,
  namePlaceholder: 'Name', add: 'Add a subscription', remove: (name, n) => `Remove ${name || `subscription ${n}`}`,
  perMonth: 'Per month', perYear: 'Per year', perDay: 'Per day',
  body: <>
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
  </>,
};

const es: CalculatorText = {
  crumbs: [{ name: 'Inicio', path: '/es' }, { name: 'Calculadora de gastos en suscripciones', path: '/es/calculadora-de-suscripciones' }],
  title: <>Calculadora de gastos <span className="heading-accent">en suscripciones.</span></>,
  intro: 'Agrega lo que pagas y cada cuánto. La calculadora lleva los planes semanales, mensuales y anuales a una misma escala para que veas cuánto te cuestan tus suscripciones al mes, al año y al día.',
  note: 'Usa una sola moneda a la vez: la calculadora no convierte entre monedas. Las cifras por mes y por día son promedios, no los próximos cobros reales. Puedes escribir los decimales con coma o con punto. Nada de lo que escribes sale de tu navegador.',
  cycles: { weekly: 'Cada semana', biweekly: 'Cada 2 semanas', monthly: 'Cada mes', quarterly: 'Cada 3 meses', semiannual: 'Cada 6 meses', yearly: 'Cada año' },
  examples: ['Streaming de video', 'Música', 'Almacenamiento en la nube'],
  subscription: 'Suscripción', price: 'Precio', billed: 'Se cobra', yearlyCost: 'Al año', yearlyInline: 'Al año: ',
  nameLabel: n => `Nombre de la suscripción ${n}`, priceLabel: n => `Precio de la suscripción ${n}`, cycleLabel: n => `Frecuencia de cobro de la suscripción ${n}`,
  namePlaceholder: 'Nombre', add: 'Agregar una suscripción', remove: (name, n) => `Quitar ${name || `la suscripción ${n}`}`,
  perMonth: 'Promedio al mes', perYear: 'Total al año', perDay: 'Promedio al día',
  body: <>
    <h2>Cómo se calculan los totales</h2>
    <p>Primero, cada precio se convierte en un costo anual: el semanal se multiplica por 52, el de cada dos semanas por 26, el mensual por 12, el de cada tres meses por 4 y el de cada seis meses por 2. Después se suman los costos anuales y el resultado se divide entre 12 para obtener la cifra mensual y entre 365 para la diaria.</p>
    <p>Por eso el promedio mensual no coincide con lo que te cobrarán en un mes concreto: un plan anual se cobra de una sola vez, aunque aquí se reparta entre los doce meses.</p>
    <p>También por eso un precio semanal puede parecer más barato de lo que es. Un plan de 36 dólares al año equivale a 3 dólares al mes, pero uno de 3 dólares a la semana equivale a 13 dólares al mes.</p>

    <h2>Qué hacer con el resultado</h2>
    <ul>
      <li><strong>Fíjate en el costo anual.</strong> Las suscripciones más caras son aquellas en las que más ahorras al cancelar o cambiar de plan.</li>
      <li><strong>Busca servicios repetidos.</strong> Dos servicios de video, dos planes de almacenamiento en la nube o un plan de música que ya viene incluido en otro paquete son oportunidades habituales de ahorro.</li>
      <li><strong>Compara el plan anual con el mensual.</strong> Si vas a mantener un servicio todo el año, el plan anual suele salir más barato. Si tienes dudas, el mensual es más fácil de dejar.</li>
      <li><strong>Divide los planes compartidos.</strong> Si compartes un plan familiar, cuenta solo tu parte.</li>
    </ul>

    <h2>Mantén el total al día</h2>
    <p>Los precios cambian y las suscripciones nuevas se van acumulando. <PageLink href="/es">Recurr</PageLink> lleva este total por ti, en cualquier moneda, y te avisa antes de cada cobro para que decidas a tiempo. Si empiezas desde cero, lee <PageLink href="/guides/how-to-track-subscriptions">cómo controlar tus suscripciones</PageLink>.</p>
  </>,
};

export const calculatorText: Record<Lang, CalculatorText> = { en, es, pt: pt.calculator, fr: fr.calculator, de: de.calculator, it: it.calculator };
