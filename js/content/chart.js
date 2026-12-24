// Drawing helpers for the Everyday Maths units: Year 4 (14 to 16), Year 5 (14) and Year 6 (10).
// Charts and tables return strings that sit inside a prompt or a story step, so their words are translated with it.
import { svg, ink as INK } from '../art.js';
import { graphData } from '../graphdata.js';
const F = 'font-family="Figtree, sans-serif" font-weight="800"';
const COL = ['#4b94c6', '#d8583f', '#5c9d5a', '#d89a26', '#85599a'];

// Vertical bar chart. rows: [name, value or null for "?"]. The scale runs from `from` to `max` in steps of `step`.
// scale: false hides the numbers; ticks: replaces them with other (wrong) numbers. Neither gets a data table: it would give the point away.
export function bars(rows, { max, step, from = 0, title = '', label = '', scale = true, ticks = null }) {
  const L = 48, T = 34, H = 170, gap = 66, W = L + rows.length * gap + 14, y = v => T + H - (v - from) / (max - from) * H;
  let g = title ? `<text x="${W / 2}" y="17" text-anchor="middle" ${F} font-size="14" fill="${INK}">${title}</text>` : '';
  for (let v = from, i = 0; v <= max; v += step, i++) {
    g += `<line x1="${L}" y1="${y(v)}" x2="${W - 6}" y2="${y(v)}" stroke="#d5deea" stroke-width="1.5"/>`;
    if (scale) g += `<text x="${L - 7}" y="${y(v) + 5}" text-anchor="end" ${F} font-size="13" fill="${INK}">${ticks ? ticks[i] : v}</text>`;
  }
  rows.forEach(([n, v], i) => {
    const x = L + 14 + i * gap, w = 38;
    g += v === null
      ? `<text x="${x + w / 2}" y="${T + H - 12}" text-anchor="middle" ${F} font-size="24" fill="${INK}">?</text>`
      : `<rect x="${x}" y="${y(v)}" width="${w}" height="${T + H - y(v)}" fill="${COL[i % COL.length]}" stroke="${INK}" stroke-width="2"/>`;
    g += `<text x="${x + w / 2}" y="${T + H + 19}" text-anchor="middle" ${F} font-size="13" fill="${INK}">${n}</text>`;
  });
  g += `<path d="M${L} ${T - 6}V${T + H}H${W - 4}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  const data = scale && !ticks ? ' ' + graphData('bars', rows.map(r => r[1]), { step, from }) : '';
  return svg(`0 0 ${W} ${T + H + 28}`, g, label, `style="display:block;width:100%;max-width:${W * 1.15}px;margin:10px 0"${data}`);
}

// Pictograph: rows of [name, symbols as one string]; key = the sentence under it.
export const pictograph = (rows, key) => `<table class="tbl picto"><tbody>${rows.map(([n, s]) => `<tr><th>${n}</th><td>${s}</td></tr>`).join('')}<tr><td colspan="2">${key}</td></tr></tbody></table>`;

// Plain table: the first row is the heading.
export const grid = (head, ...rows) => `<table class="tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

// A cloth bag of marbles. balls: a string of colour letters (r, b, g, y).
const BALL = { r: '#d8583f', b: '#4b94c6', g: '#5c9d5a', y: '#efbf4b' };
export function bag(balls, label) {
  const n = balls.length, per = Math.min(5, Math.ceil(n / Math.ceil(n / 5))), R = Math.ceil(n / per);
  const W = Math.max(150, per * 30 + 50), H = R * 30 + 72;
  let g = `<path d="M${W / 2 - 26} 26 Q${W / 2} 36 ${W / 2 + 26} 26 Q${W - 4} 50 ${W - 8} ${H - 20} Q${W - 10} ${H - 6} ${W - 30} ${H - 6} H30 Q10 ${H - 6} 8 ${H - 20} Q4 50 ${W / 2 - 26} 26Z" fill="#fff4d1" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M${W / 2 - 26} 26 L${W / 2 - 34} 8 Q${W / 2} 18 ${W / 2 + 34} 8 L${W / 2 + 26} 26" fill="#ffe7a3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  [...balls].forEach((c, i) => {
    const r = Math.floor(i / per), k = Math.min(per, n - r * per);
    g += `<circle cx="${W / 2 + (i % per - (k - 1) / 2) * 30}" cy="${62 + r * 30}" r="12" fill="${BALL[c]}" stroke="${INK}" stroke-width="2.5"/>`;
  });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W * 1.1}px"`);
}

// Pie chart. slices: [name, degrees, text under the name]. Names sit outside the circle, clockwise from the top.
export function pie(slices, { title = '', label = '' } = {}) {
  const cx = 170, cy = 128, R = 78, pt = (a, r) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)].map(v => Math.round(v * 10) / 10);
  let g = title ? `<text x="${cx}" y="17" text-anchor="middle" ${F} font-size="14" fill="${INK}">${title}</text>` : '', a = 0;
  slices.forEach(([name, deg, sub], i) => {
    const [x1, y1] = pt(a, R), [x2, y2] = pt(a + deg, R), [lx, ly] = pt(a + deg / 2, R + 14), side = lx > cx + 12 ? 'start' : lx < cx - 12 ? 'end' : 'middle';
    g += `<path d="M${cx} ${cy}L${x1} ${y1}A${R} ${R} 0 ${deg > 180 ? 1 : 0} 1 ${x2} ${y2}Z" fill="${COL[i % COL.length]}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    g += `<text x="${lx}" y="${ly + (sub ? -3 : 4)}" text-anchor="${side}" ${F} font-size="13" fill="${INK}">${name}</text>`;
    if (sub) g += `<text x="${lx}" y="${ly + 13}" text-anchor="${side}" ${F} font-size="13" fill="${INK}">${sub}</text>`;
    a += deg;
  });
  const data = slices.every(s => s[2]) ? ' ' + graphData('pie', slices.map(s => s[2])) : '';
  return svg('0 0 340 232', g, label, `style="display:block;width:100%;max-width:390px;margin:10px 0"${data}`);
}
