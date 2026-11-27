// Small hand-rolled SVG charts. No library, no network: each function takes a
// data series and returns an SVG string the page inserts directly. All charts
// share one visual language — thin gridlines, labelled axes, a single accent.

const INK = '#1f3a5f';
const GRID = '#e3ddd2';
const AXIS = '#8a8378';
const ACCENT = '#c8102e';
const ACCENT_SOFT = '#e2574c';
const TEAL = '#0f766e';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Nice round step for an axis: 1, 2 or 5 times a power of ten.
function niceStep(range, ticks) {
  const raw = range / ticks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
  return step * mag;
}

function axisTicks(min, max, ticks = 4) {
  if (max === min) max = min + 1;
  const step = niceStep(max - min, ticks);
  const start = Math.ceil(min / step) * step;
  const out = [];
  for (let v = start; v <= max + step * 0.001; v += step) out.push(v);
  if (out.length < 2) out.push(max);
  return out;
}

function fmt(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// A line chart with an area fill, dots and year labels on the x axis.
// series: [{ year, value }], opts: { height, color, unit, decimals, ymin }
export function lineChart(series, opts = {}) {
  const W = 720;
  const H = opts.height ?? 300;
  const padL = 56;
  const padR = 16;
  const padT = 14;
  const padB = 34;
  const color = opts.color ?? INK;
  const values = series.map((d) => d.value);
  let min = opts.ymin ?? Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const x = (i) => padL + (i * (W - padL - padR)) / Math.max(series.length - 1, 1);
  const y = (v) => padT + ((max - v) * (H - padT - padB)) / (max - min);
  const ticks = axisTicks(min, max, 4);
  const points = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  const area = `M ${x(0).toFixed(1)},${y(min).toFixed(1)} ` +
    series.map((d, i) => `L ${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ') +
    ` L ${x(series.length - 1).toFixed(1)},${y(min).toFixed(1)} Z`;
  const labels = series
    .filter((_, i) => i % Math.ceil(series.length / 6) === 0 || i === series.length - 1)
    .map((d, k, arr) => {
      const i = series.indexOf(d);
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      return `<text x="${x(i)}" y="${H - 10}" font-size="12" fill="${AXIS}" text-anchor="${anchor}">${d.year}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart" preserveAspectRatio="xMidYMid meet">` +
    ticks.map((t) =>
      `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(t) + 4}" font-size="12" fill="${AXIS}" text-anchor="end">${fmt(t)}${opts.unit ?? ''}</text>`,
    ).join('') +
    `<path d="${area}" fill="${color}" fill-opacity="0.08"/>` +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    series.map((d, i) =>
      `<circle cx="${x(i)}" cy="${y(d.value)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>` +
      (i === series.length - 1
        ? `<text x="${x(i) - 6}" y="${y(d.value) - 10}" font-size="13" font-weight="700" fill="${color}" text-anchor="end">${fmt(d.value)}${opts.unit ?? ''}</text>`
        : ''),
    ).join('') +
    labels +
    `</svg>`;
}

// A vertical bar chart. series: [{ label, value }], opts: { height, color, unit }.
export function barChart(series, opts = {}) {
  const W = 720;
  const H = opts.height ?? 300;
  const padL = 56;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const color = opts.color ?? ACCENT;
  const values = series.map((d) => d.value);
  const max = Math.max(...values) * 1.08;
  const min = Math.min(0, ...values) * 1.08;
  const slot = (W - padL - padR) / series.length;
  const barW = Math.min(44, slot * 0.62);
  const x = (i) => padL + i * slot + (slot - barW) / 2;
  const y = (v) => padT + ((max - v) * (H - padT - padB)) / (max - min);
  const zeroY = y(0);
  const ticks = axisTicks(min, max, 4);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart" preserveAspectRatio="xMidYMid meet">` +
    ticks.map((t) =>
      `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(t) + 4}" font-size="12" fill="${AXIS}" text-anchor="end">${fmt(t)}${opts.unit ?? ''}</text>`,
    ).join('') +
    series.map((d, i) => {
      const top = Math.min(y(d.value), zeroY);
      const h = Math.abs(zeroY - y(d.value));
      const label = esc(d.label);
      return `<rect x="${x(i).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="3" fill="${d.value < 0 ? ACCENT_SOFT : color}"/>` +
        `<text x="${(x(i) + barW / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" font-size="12" font-weight="700" fill="${INK}" text-anchor="middle">${fmt(d.value)}${opts.unit ?? ''}</text>` +
        `<text x="${(x(i) + barW / 2).toFixed(1)}" y="${H - 10}" font-size="12" fill="${AXIS}" text-anchor="middle">${label}</text>`;
    }).join('') +
    `</svg>`;
}

// A two-series line chart (for example men and women), with a legend.
export function dualLineChart(seriesA, seriesB, labelA, labelB, opts = {}) {
  const W = 720;
  const H = opts.height ?? 300;
  const padL = 56;
  const padR = 16;
  const padT = 30;
  const padB = 34;
  const all = [...seriesA.map((d) => d.value), ...seriesB.map((d) => d.value)];
  let min = Math.min(...all);
  let max = Math.max(...all);
  const pad = (max - min) * 0.15 || 1;
  min -= pad;
  max += pad;
  const n = seriesA.length;
  const x = (i) => padL + (i * (W - padL - padR)) / Math.max(n - 1, 1);
  const y = (v) => padT + ((max - v) * (H - padT - padB)) / (max - min);
  const ticks = axisTicks(min, max, 4);
  const pts = (s) => s.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  const labels = seriesA
    .filter((_, i) => i % Math.ceil(n / 6) === 0 || i === n - 1)
    .map((d) => {
      const i = seriesA.indexOf(d);
      const anchor = i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
      return `<text x="${x(i)}" y="${H - 10}" font-size="12" fill="${AXIS}" text-anchor="${anchor}">${d.year}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart comparing two series" preserveAspectRatio="xMidYMid meet">` +
    `<g font-size="13" fill="${INK}"><rect x="${padL}" y="6" width="12" height="3" fill="${INK}"/><text x="${padL + 18}" y="12">${esc(labelA)}</text>` +
    `<rect x="${padL + 130}" y="6" width="12" height="3" fill="${ACCENT}"/><text x="${padL + 148}" y="12">${esc(labelB)}</text></g>` +
    ticks.map((t) =>
      `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y(t) + 4}" font-size="12" fill="${AXIS}" text-anchor="end">${fmt(t)}${opts.unit ?? ''}</text>`,
    ).join('') +
    `<polyline points="${pts(seriesA)}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<polyline points="${pts(seriesB)}" fill="none" stroke="${ACCENT}" stroke-width="2.5" stroke-linejoin="round"/>` +
    seriesA.map((d, i) => `<circle cx="${x(i)}" cy="${y(d.value)}" r="3" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join('') +
    seriesB.map((d, i) => `<circle cx="${x(i)}" cy="${y(d.value)}" r="3" fill="#fff" stroke="${ACCENT}" stroke-width="2"/>`).join('') +
    labels +
    `</svg>`;
}

// Horizontal bars for the age-structure split: one row per group.
export function shareBars(rows, opts = {}) {
  const W = 720;
  const rowH = 52;
  const H = rows.length * rowH + 8;
  const padL = 150;
  const padR = 70;
  const max = Math.max(...rows.map((r) => r.share));
  const barMax = W - padL - padR;
  const colors = [INK, TEAL, ACCENT];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Shares as horizontal bars" preserveAspectRatio="xMidYMid meet">` +
    rows.map((r, i) => {
      const y = 8 + i * rowH;
      const w = (r.share / max) * barMax;
      return `<text x="${padL - 12}" y="${y + 22}" font-size="13" fill="${INK}" text-anchor="end">${esc(r.group)}</text>` +
        `<rect x="${padL}" y="${y + 6}" width="${w.toFixed(1)}" height="24" rx="4" fill="${colors[i % colors.length]}"/>` +
        `<text x="${padL + w + 10}" y="${y + 23}" font-size="13" font-weight="700" fill="${INK}">${r.share.toFixed(1)}% · ${r.millions.toFixed(1)}m</text>`;
    }).join('') +
    `</svg>`;
}

export { INK, ACCENT, TEAL };
