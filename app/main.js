// Nippon in Numbers: the router and the controls. The site is one page with
// hash routes — #/population, #/economy and so on — so every section is reached
// by a link and the back button works. Rendering is synchronous: render()
// writes the page, then sets window.__shotReady so a screenshot script knows
// the page is on screen.
//
//   #/                overview
//   #/population      population, age structure, fertility
//   #/economy         GDP, growth, prices, jobs, trade
//   #/health          life expectancy, health and environment
//   #/education       schooling and PISA scores
//   #/regions         the ten largest prefectures, sortable and searchable
//   #/sources         every source, and the methods
//
// Controls are wired by delegation on #app, so a re-render never loses them:
// year-range and chart-type buttons, the economy indicator tabs, the sortable
// prefecture table, the prefecture search box, and the prefecture detail rows.

import { render, state, titles } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelector('.site-nav');

function route() {
  const hash = location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  return path.startsWith('/') ? path : '/';
}

function draw() {
  window.__shotReady = false;
  const path = route();
  app.innerHTML = render(path);
  document.title = `${titles(path)} | Nippon in Numbers`;
  const link = nav.querySelector(`[href="#${path}"]`);
  nav.querySelectorAll('a').forEach((a) => a.removeAttribute('aria-current'));
  if (link) link.setAttribute('aria-current', 'page');
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener('click', (event) => {
  const row = event.target.closest('[data-action="select-pref"]');
  if (row) {
    state.selectedPrefecture = row.dataset.name;
    draw();
    return;
  }
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { action, value, group, key } = button.dataset;
  if (action === 'range') {
    if (group === 'pop') state.popRange = value;
    if (group === 'econ') state.econRange = value;
  } else if (action === 'popchart') {
    state.popChart = value;
  } else if (action === 'econseries') {
    state.econSeries = value;
  } else if (action === 'sort') {
    if (state.regionSort.key === key) {
      state.regionSort.dir = -state.regionSort.dir;
    } else {
      state.regionSort = { key, dir: key === 'name' || key === 'capital' ? 1 : -1 };
    }
  } else {
    return;
  }
  draw();
});

// Enter on a focused table row selects that prefecture, like a click.
app.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  const row = event.target.closest('[data-action="select-pref"]');
  if (!row) return;
  state.selectedPrefecture = row.dataset.name;
  draw();
});

// The search box filters as you type, without moving the page.
app.addEventListener('input', (event) => {
  if (event.target.id !== 'region-search') return;
  state.regionQuery = event.target.value;
  const pos = event.target.selectionStart;
  draw();
  const again = document.getElementById('region-search');
  if (again) {
    again.focus();
    again.setSelectionRange(pos, pos);
  }
});

window.addEventListener('hashchange', draw);
draw();
