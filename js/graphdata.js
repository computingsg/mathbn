// The values behind a graph, kept on its <svg> for js/datatable.js. values: numbers, or null for one the pupil must find.
export const graphData = (kind, values, { step = '', from = 0, unit = '' } = {}) => `data-graph="${[kind, step, from, unit, values.map(v => v ?? '?').join(',')].join('|')}"`;
