// "Read this graph as a table": bar charts, line graphs and pie charts carry their values in data-graph.
// The names are read off the drawing itself, so the table is always in the same language as the graph.
// Only what the graph shows goes in: a missing bar is "?", and a bar that ends between two lines is described, not measured.
import { t } from './i18n.js?v=20261224b';

const el = (tag, text, attrs = {}) => { const e = document.createElement(tag); if (text) e.textContent = text; for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };

function build(svg) {
  const [kind, step, from, unit, list] = svg.dataset.graph.split('|');
  const texts = [...svg.querySelectorAll('text')], title = texts[0]?.textContent || '';
  const values = list.split(',');
  let names;
  if (kind === 'pie') names = values.map((_, i) => texts[1 + 2 * i]?.textContent || '');
  else { const y = e => +e.getAttribute('y'), low = Math.max(...texts.map(y)); names = texts.filter(e => y(e) === low).map(e => e.textContent); }
  const show = v => {
    if (v === '?' || kind !== 'bars') return v + (v === '?' ? '' : unit);
    const steps = (v - from) / step, down = +from + Math.floor(steps) * step;
    return Number.isInteger(steps) ? v : t(steps % 1 === .5 ? 'halfway between {0} and {1}' : 'between {0} and {1}', down, down + +step);
  };
  const box = el('details', '', { class: 'data-table' }), table = el('table', '', { class: 'tbl' }), head = el('tr'), body = el('tbody');
  head.append(el('td'), el('th', title, { scope: 'col' }));
  const thead = el('thead'); thead.append(head);
  names.forEach((n, i) => { const r = el('tr'); r.append(el('th', n, { scope: 'row' }), el('td', show(values[i]))); body.append(r); });
  table.append(thead, body);
  box.append(el('summary', t('Read this graph as a table')), table);
  if (+from) box.append(el('p', t('The scale starts at {0}, not at 0.', from)));
  return box;
}

// Adds the table under every graph, also in steps and solutions that open later.
export function graphTables(root) {
  const run = () => root.querySelectorAll('svg[data-graph]').forEach(svg => { if (!svg.nextElementSibling?.matches('.data-table')) svg.after(build(svg)); });
  new MutationObserver(run).observe(root, { childList: true, subtree: true });
  run();
}
