import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parsePrice } from '../src/price.ts';

const languages = ['en', 'es', 'pt', 'fr', 'de', 'it'];
const check = (lang, cases) => {
  for (const [text, expected] of cases) assert.equal(parsePrice(text, lang), expected, `${lang} "${text}"`);
};

test('reads a decimal comma or a decimal point in every language', () => {
  for (const lang of languages) {
    check(lang, [['15.49', 15.49], ['15,49', 15.49], ['0,99', 0.99], [',5', 0.5], ['12', 12], ['12,', 12], ['12.', 12]]);
  }
});

test('reads thousands separators in either style', () => {
  for (const lang of languages) {
    check(lang, [['1.299,00', 1299], ['1,299.00', 1299], ['1 299,50', 1299.5], ['1\u202f299,50', 1299.5], ['1’299.50', 1299.5], ['1.299.000', 1299000], ['1,299', 1299]]);
  }
  for (const lang of languages.slice(1)) check(lang, [['16.900', 16900], ['0.999', 0.999]]);
  check('en', [['16.900', 16.9]]);
});

test('ignores currency signs and rejects anything that is not a positive price', () => {
  check('es', [['US$ 15.49', 15.49], ['15,49 €', 15.49], ['R$ 1.299,90', 1299.9], ['Fr. 15.90', 15.9], ['15,–', 15], ['', 0], ['abc', 0], ['-5', 0], ['.', 0]]);
});
