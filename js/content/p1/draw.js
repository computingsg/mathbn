// P1 drawing helpers: re-export the shared helpers, plus the ones for the everyday-maths pages (units 11 to 13).
import { svg, T, INK } from '../p6/draw.js';
export * from '../p6/draw.js';

// a line of animals (emoji) walking towards the flag; the first one is next to the flag
export function lineUp(animals, { label = '' } = {}) {
  const s = 44, W = 56 + animals.length * s;
  let g = `<line x1="6" y1="58" x2="${W - 6}" y2="58" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>` + T(26, 48, '🏁', { size: 28 });
  animals.forEach((a, i) => { g += T(56 + i * s + s / 2, 48, a, { size: 30 }); });
  return svg(`0 0 ${W} 66`, g, label || `A line of ${animals.length} animals behind a flag`, `style="max-width:${Math.min(W, 500)}px"`);
}
// jumps on a number line: start number, then the size of each jump (negative = jump back)
export function jumps(start, hops, { label = '', hide = false } = {}) {
  const at = [start];
  hops.forEach(d => at.push(at[at.length - 1] + d));
  const lo = Math.min(...at) - 1, hi = Math.max(...at) + 1, u = 340 / (hi - lo), x = n => 20 + (n - lo) * u;
  let g = `<line x1="12" y1="70" x2="368" y2="70" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
  for (let n = lo; n <= hi; n++) g += `<line x1="${x(n)}" y1="64" x2="${x(n)}" y2="76" stroke="${INK}" stroke-width="1.6"/>`;
  at.forEach((n, i) => { g += T(x(n), 96, hide && i === at.length - 1 ? '?' : n, { size: 16, fill: i === at.length - 1 ? '#d8583f' : INK }); });
  hops.forEach((d, i) => {
    const a = x(at[i]), b = x(at[i + 1]);
    g += `<path d="M${a} 62 Q${(a + b) / 2} 16 ${b} 62" fill="none" stroke="#1b837e" stroke-width="3"/><circle cx="${b}" cy="62" r="4" fill="#1b837e"/>` + T((a + b) / 2, 28, (d > 0 ? '+' : '−') + Math.abs(d), { size: 15, fill: '#0b7a73' });
  });
  return svg('0 0 380 104', g, label || `Jumps on a number line starting from ${start}`, 'style="max-width:400px"');
}
// Brunei money: '$1', '$5', '$10' notes and '5', '10', '20', '50' sen coins, in rows of up to `per`
export function cash(items, { label = '', per = 6 } = {}) {
  const note = { $1: '#8fbdf0', $5: '#8fd19a', $10: '#f29a92' }, r = { 5: 17, 10: 19, 20: 22, 50: 25 };
  let g = '', x = 8, y = 0, W = 0;
  items.forEach((it, i) => {
    if (i && i % per === 0) { x = 8; y += 60; }
    if (note[it]) {
      g += `<rect x="${x}" y="${y + 10}" width="82" height="42" rx="4" fill="${note[it]}" stroke="${INK}" stroke-width="1.8"/><circle cx="${x + 64}" cy="${y + 31}" r="11" fill="#fff" opacity=".55"/>` + T(x + 28, y + 37, it, { size: 17 });
      x += 90;
    } else {
      const R = r[it], gold = it === '20' || it === '50';
      g += `<circle cx="${x + 26}" cy="${y + 31}" r="${R}" fill="${gold ? '#f5cf6b' : '#dfe4ec'}" stroke="${INK}" stroke-width="1.8"/>` + T(x + 26, y + 33, it, { size: 15 }) + T(x + 26, y + 43, 'sen', { size: 9 });
      x += 58;
    }
    W = Math.max(W, x);
  });
  return svg(`0 0 ${W + 4} ${y + 62}`, g, label || `Brunei money: ${items.map(i => (note[i] ? i : i + ' sen')).join(', ')}`, `style="max-width:${Math.min((W + 4) * 1.15, 460)}px"`);
}
// a clock face at h o'clock: short red hour hand, long blue minute hand on 12
export function oclock(h, { label = '', size = 170 } = {}) {
  const c = 90, at = (n, r) => { const a = (n * 30 - 90) * Math.PI / 180; return [(c + r * Math.cos(a)).toFixed(1), (c + r * Math.sin(a)).toFixed(1)]; };
  let g = `<circle cx="${c}" cy="${c}" r="82" fill="#fff" stroke="#1b837e" stroke-width="8"/>`;
  for (let n = 1; n <= 12; n++) {
    const [x, y] = at(n, 60), [a, b] = at(n, 77), [p, q] = at(n, 71);
    g += `<line x1="${p}" y1="${q}" x2="${a}" y2="${b}" stroke="${INK}" stroke-width="2.5"/>` + T(x, +y + 6, n, { size: 17 });
  }
  const [hx, hy] = at(h, 34), [mx, my] = at(12, 50);
  g += `<line x1="${c}" y1="${c}" x2="${mx}" y2="${my}" stroke="#2f6fd0" stroke-width="4.5" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${hx}" y2="${hy}" stroke="#d8583f" stroke-width="8" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="6" fill="${INK}"/>`;
  return svg('0 0 180 180', g, label || `A clock: the short hand points to ${h} and the long hand points to 12`, `style="max-width:${size}px"`);
}
// a centimetre ruler from 0 to n with a ribbon lying from `from` to `to`
export function cmRuler(n, from, to, { label = '' } = {}) {
  const s = 360 / n, x = k => 14 + k * s;
  let g = `<rect x="4" y="44" width="380" height="34" rx="4" fill="#ffe9b3" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i <= n; i++) g += `<line x1="${x(i)}" y1="44" x2="${x(i)}" y2="57" stroke="${INK}" stroke-width="1.8"/>` + T(x(i), 72, i, { size: 13 });
  [from, to].forEach(k => { g += `<line x1="${x(k)}" y1="12" x2="${x(k)}" y2="44" stroke="#d8583f" stroke-width="1.4" stroke-dasharray="4 3"/>`; });
  g += `<rect x="${x(from)}" y="14" width="${(to - from) * s}" height="18" rx="3" fill="#4b94c6" stroke="${INK}" stroke-width="2"/>`;
  return svg('0 0 388 84', g, label || `A ribbon above a centimetre ruler, from the ${from} mark to the ${to} mark`, 'style="max-width:420px"');
}
// a pencil measured with n paper clips laid end to end
export function clips(n, { label = '' } = {}) {
  const s = 44, L = n * s;
  let g = `<path d="M10 12 h${L - 22} l22 10 l-22 10 h-${L - 22} z" fill="#efbf4b" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${L + 2} 18.5 l8 3.5 l-8 3.5 z" fill="${INK}"/><rect x="10" y="12" width="14" height="20" fill="#ff8fa3" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) g += `<rect x="${12 + i * s}" y="42" width="${s - 4}" height="16" rx="8" fill="none" stroke="#2f6fd0" stroke-width="3"/><path d="M${20 + i * s} 50 h${s - 20}" stroke="#2f6fd0" stroke-width="3" stroke-linecap="round"/>`;
  return svg(`0 0 ${L + 20} 66`, g, label || 'A pencil with paper clips laid end to end below it', `style="max-width:${L + 40}px"`);
}
// tally marks for n: bundles of five, then the rest
export function tally(n, { label = 'Tally marks' } = {}) {
  let g = '', x = 14;
  for (let left = n; left > 0; left -= 5) {
    const k = Math.min(left, 5), m = Math.min(k, 4);
    for (let i = 0; i < m; i++) g += `<line x1="${x + i * 11}" y1="10" x2="${x + i * 11}" y2="46" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (k === 5) g += `<line x1="${x - 7}" y1="42" x2="${x + 40}" y2="14" stroke="#d8583f" stroke-width="3.5" stroke-linecap="round"/>`;
    x += 62;
  }
  return svg(`0 0 ${x - 8} 56`, g, label, `style="max-width:${x}px"`);
}

// The next two return HTML tables, not SVG, so they can sit inside a prompt and be translated with it.
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// a month: `first` = weekday of the 1st (0 = Monday), `days` = number of days
export function month(title, first, days, heads = DAYS) {
  let cells = Array(first).fill('<td></td>');
  for (let d = 1; d <= days; d++) cells.push(`<td>${d}</td>`);
  while (cells.length % 7) cells.push('<td></td>');
  let rows = '';
  for (let i = 0; i < cells.length; i += 7) rows += `<tr>${cells.slice(i, i + 7).join('')}</tr>`;
  return `<table class="tbl cal"><thead><tr><th colspan="7">${title}</th></tr><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
}
// a pictograph: rows of [name, symbol, how many symbols]; key = the sentence under it
export const picto = (rows, key) => `<table class="tbl picto"><tbody>${rows.map(([n, s, k]) => `<tr><th>${n}</th><td>${s.repeat(k)}</td></tr>`).join('')}<tr><td colspan="2">${key}</td></tr></tbody></table>`;
