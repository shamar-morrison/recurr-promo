import type { Lang } from './site';

/**
 * Reads a typed price. Spanish speakers write decimals with a comma or a point
 * depending on the country, so both work: "15,49", "15.49", "1.299,00", "1,299.00".
 * A lone separator before exactly three digits groups thousands ("16.900" pesos),
 * except a point in English, where it is always the decimal mark.
 * Returns 0 for anything that isn't a positive price.
 */
export function parsePrice(text: string, lang: Lang): number {
  if (/^\s*[-−]/.test(text)) return 0;
  const digits = text.replace(/[^\d.,]/g, '').replace(/[.,]+$/, '');
  const at = Math.max(digits.lastIndexOf('.'), digits.lastIndexOf(','));
  if (at === -1) return Number(digits);
  const mark = digits[at];
  const whole = digits.slice(0, at);
  const rest = digits.slice(at + 1);
  const grouped = whole.includes(mark)
    || (rest.length === 3 && /^[1-9]\d{0,2}$/.test(whole) && !(lang === 'en' && mark === '.'));
  return Number(grouped ? digits.replace(/[.,]/g, '') : `${whole.replace(/[.,]/g, '')}.${rest}`);
}
