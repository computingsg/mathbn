// Units a pupil may type after (or, for money, before) a number, in English and BM.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box (in either language), or from `unit` on the blank.
import { t } from './i18n.js?v=20261224b';

export const UNITS = {
  $: ['$', 'b$', 'bnd', 'dollar', 'dollars', 'dolar'], s$: ['s$'], rm: ['rm', 'ringgit'], sen: ['sen', '¢', 'cent', 'cents'], '%': ['%', 'percent', 'per cent', 'peratus'],
  mm: ['mm', 'millimetre', 'millimetres', 'milimeter'], cm: ['cm', 'centimetre', 'centimetres', 'sentimeter'], dm: ['dm'],
  m: ['m', 'metre', 'metres', 'meter', 'meters'], km: ['km', 'kilometre', 'kilometres', 'kilometer'],
  'mm²': ['mm²'], 'cm²': ['cm²'], 'dm²': ['dm²'], 'm²': ['m²'], 'km²': ['km²'], 'cm³': ['cm³'], 'dm³': ['dm³'], 'm³': ['m³'],
  g: ['g', 'gram', 'grams'], kg: ['kg', 'kilogram', 'kilograms'],
  ml: ['ml', 'millilitre', 'millilitres', 'mililiter'], l: ['l', 'litre', 'litres', 'liter'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'saat'], min: ['min', 'mins', 'minute', 'minutes', 'minit'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'j', 'jam'],
  days: ['day', 'days', 'hari'], weeks: ['week', 'weeks', 'minggu'], months: ['month', 'months', 'bulan'], years: ['year', 'years', 'tahun'],
  'km/h': ['km/h', 'kmh', 'kph', 'km/j', 'km/jam', 'km sejam'], 'm/s': ['m/s', 'm/saat'], 'm/min': ['m/min', 'm/minit'], 'cm/s': ['cm/s', 'cm/saat'], 'km/min': ['km/min', 'km/minit'],
  '°': ['°', 'degree', 'degrees', 'darjah'], '°c': ['°c', 'degrees celsius', 'darjah celsius'],
};
// BM counting words. They fit anything that is counted, so they are fine wherever no unit is asked for.
const COUNTERS = new Set(['orang', 'biji', 'buah', 'batang', 'keping', 'helai', 'ekor', 'unit', 'kali']);
const MONEY_BEFORE = /^([-−–]?)\s*(b\$|s\$|\$|bnd|rm)\s*/;
export const SHOW = { l: 'litres', ml: 'ml', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', days: 'days', weeks: 'weeks', months: 'months', years: 'years', $: 'dollars', s$: 'Singapore dollars', rm: 'ringgit' };
export const showUnit = u => (SHOW[u] ? t(SHOW[u]) : u);

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
const tidy = s => s.toLowerCase()
  .replace(/(?:sq\.?|square)\s+([ckmd]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([ckmd]?m)(?![a-z])/g, '$1³')
  .replace(/(?:sq\.?|square)\s+(centimetre|kilometre|metre)s?/g, (_, w) => ALIAS.get(w) + '²')
  .replace(/(?<![a-z])([ckmd]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/(?<![a-z])([ckmd]?m|sentimeter|kilometer|meter)\s+(persegi|padu)(?![a-z])/g, (_, w, p) => ALIAS.get(w) + (p === 'persegi' ? '²' : '³'))
  .replace(/\s*\/\s*(?=[a-z])/g, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "$4.50" -> { num: '4.50', unit: '$' }   "8 tins" -> { num: '8', word: 'tins' }
export function splitUnit(raw) {
  let s = tidy(String(raw ?? '').trim()).replace(/(\d)\s*\.$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = ALIAS.get(money[2]); s = money[1] + s.slice(money[0].length); }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '' };
  const word = m[2].replace(/[\s.]+$/, ''), known = ALIAS.get(word);
  if (unit && known !== unit) return { num: s, unit, word };
  return { num: m[1], unit: known || '', word: known ? '' : word };
}

const plain = s => s.replace(/<br>| (?:&nbsp; ?)+/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
// What is printed around each answer box: { before, after, unit } by blank number.
export function boxContext(q) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((t, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, t.index)), after = plain(tpl.slice(t.index + t[0].length, toks[k + 1]?.index ?? tpl.length));
    // on the same line only, and not a name: "{0}<br>m = {1}" and "Min: {1}" name the next box, "five {0}s" is a plural, "{0} hari Ahad" is Sundays
    const w = tidy(after).match(/^(?!s(?![a-z]))[^\S\n]*(?!hari (?:ahad|isnin|selasa|rabu|khamis|jumaat|sabtu|bulan|raya))([a-z°¢²³/%]+)(?![a-z°¢²³/%]|\s*: *$)/), money = tidy(before).match(/(s\$|b?\$|(?<![a-z])rm)\s*$/);
    const unit = money ? ALIAS.get(money[1]) : (w && ALIAS.get(w[1])) || '';
    for (const i of t[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  if (COUNTERS.has(typed.word) && !box?.unit) return '';
  if (!box) return typed.word ? 'word' : '';
  if (typed.word) {
    // "8 boxes" is fine beside "{0} full boxes"
    const words = s => s.toLowerCase().trim().split(/[^\p{L}\p{M}'-]+/u).filter(Boolean).slice(0, 4).map(w => w.replace(/s$/, ''));
    return words(box.after || '').includes(words(typed.word)[0]) ? '' : 'word';
  }
  if (typed.unit === '$' && box.unit === 's$') return ''; // a plain $ beside a printed S$
  return typed.unit && typed.unit !== box.unit ? 'unit' : '';
}
