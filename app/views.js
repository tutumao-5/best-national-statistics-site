// Page renderers for Nippon in Numbers. Each function returns the HTML for one
// hash route. Charts come from charts.js; figures come from data.js. Every
// figure on every page carries its source line, so a reader can check it.
//
// Page state (year range, chart type, table sort, prefecture search and the
// selected prefecture) lives in this module; main.js calls render() after a
// control changes it.

import {
  AGE_STRUCTURE_2024,
  COUNTRY,
  CPI_SERIES,
  EDUCATION_FACTS,
  ENVIRONMENT_FACTS,
  EXPORTS_SERIES,
  FERTILITY_SERIES,
  GDP_GROWTH_SERIES,
  GDP_SERIES,
  HEADLINES,
  HEALTH_FACTS,
  LIFE_EXPECTANCY_SERIES,
  POPULATION_SERIES,
  PREFECTURES,
  SOURCES,
  UNEMPLOYMENT_SERIES,
} from './data.js';
import { barChart, dualLineChart, lineChart, shareBars } from './charts.js';

export const state = {
  popRange: 'all', // 'all' (2015–2024) or 'recent' (2020–2024)
  popChart: 'line', // 'line' or 'bar'
  econRange: 'all',
  econSeries: 'gdp', // 'gdp' | 'growth' | 'cpi' | 'unemp'
  regionSort: { key: 'population', dir: -1 },
  regionQuery: '',
  selectedPrefecture: 'Tokyo',
};

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function card(fact) {
  return `<article class="fact-card"><p class="fact-label">${fact.label}</p>` +
    `<p class="fact-value">${fact.value}</p><p class="fact-note">${fact.note}</p>` +
    `<p class="fact-source">${fact.source}</p></article>`;
}

function rangeButtons(current, group) {
  return `<div class="controls" role="group" aria-label="Year range">` +
    `<button type="button" data-action="range" data-group="${group}" data-value="all" class="${current === 'all' ? 'active' : ''}">2015–2024</button>` +
    `<button type="button" data-action="range" data-group="${group}" data-value="recent" class="${current === 'recent' ? 'active' : ''}">2020–2024</button></div>`;
}

function sliceYears(series, range) {
  return range === 'recent' ? series.filter((d) => d.year >= 2020) : series;
}

function overview() {
  const pop = POPULATION_SERIES;
  const gdp = GDP_SERIES;
  return `<section class="hero">
    <p class="eyebrow">National statistics · ${COUNTRY.japanese}</p>
    <h1>Japan in numbers</h1>
    <p class="lede">The population, the economy, health and schooling of one country,
    from the official figures — every number labelled with its source and year,
    updated ${COUNTRY.updated}.</p>
    <nav class="hero-links" aria-label="Start exploring">
      <a href="#/population">Population ↓</a>
      <a href="#/economy">Economy ↓</a>
      <a href="#/regions">Regions ↓</a>
    </nav>
  </section>
  <section aria-label="Headline indicators"><div class="fact-grid">
    ${HEADLINES.map(card).join('')}
  </div></section>
  <section class="split">
    <article class="panel">
      <h2>Population is shrinking — slowly</h2>
      <p>Japan had ${pop[pop.length - 1].value} million people on 1 October 2024,
      down from a 2008 peak of 128.08 million. The decline has run every year since 2011.</p>
      ${lineChart(pop, { unit: 'm' })}
      ${sourceLine('Statistics Bureau of Japan, Population Estimates, 2015–2024 (2020: Population Census).')}
      <p><a class="more" href="#/population">Population in detail →</a></p>
    </article>
    <article class="panel">
      <h2>Nominal GDP, US$ trillion</h2>
      <p>Output in dollars fell after 2021 as the yen weakened, even while the economy
      kept growing in yen terms. Japan remains the world’s fourth-largest economy.</p>
      ${barChart(gdp.map((d) => ({ label: String(d.year), value: d.value })), { unit: '' })}
      ${sourceLine('IMF, World Economic Outlook, October 2025.')}
      <p><a class="more" href="#/economy">Economy in detail →</a></p>
    </article>
  </section>
  <section class="panel">
    <h2>At a glance</h2>
    <table class="data-table"><thead><tr><th>Indicator</th><th>Latest</th><th>Year</th><th>Source</th></tr></thead><tbody>
      <tr><td>Population</td><td>124.09 million</td><td>2024</td><td>Statistics Bureau of Japan</td></tr>
      <tr><td>Median age</td><td>49.5 years</td><td>2024</td><td>UN World Population Prospects 2024</td></tr>
      <tr><td>Nominal GDP</td><td>$4.03 trillion</td><td>2024</td><td>IMF, World Economic Outlook Oct 2025</td></tr>
      <tr><td>GDP per person</td><td>$32,500</td><td>2024</td><td>IMF, World Economic Outlook Oct 2025</td></tr>
      <tr><td>Life expectancy</td><td>84.0 years</td><td>2023</td><td>MHLW, Abridged Life Tables</td></tr>
      <tr><td>Unemployment</td><td>2.5%</td><td>2024</td><td>Statistics Bureau, Labour Force Survey</td></tr>
      <tr><td>Consumer prices</td><td>+2.7% year on year</td><td>2024</td><td>Statistics Bureau, CPI</td></tr>
      <tr><td>Exports of goods</td><td>¥107.9 trillion</td><td>2024</td><td>Ministry of Finance, Trade Statistics</td></tr>
      <tr><td>Government debt</td><td>236.7% of GDP</td><td>2024</td><td>IMF, World Economic Outlook Oct 2025</td></tr>
      <tr><td>Land area</td><td>377,975 km²</td><td>—</td><td>Statistics Bureau, Statistical Handbook 2024</td></tr>
    </tbody></table>
    <p class="note">GDP per person is the IMF figure for 2024, rounded to the nearest $100.
    Median age is the UN medium estimate. See <a href="#/sources">Sources &amp; methods</a> for every figure.</p>
  </section>`;
}

function population() {
  const series = sliceYears(POPULATION_SERIES, state.popRange);
  const chart = state.popChart === 'bar'
    ? barChart(series.map((d) => ({ label: String(d.year), value: d.value })), { unit: 'm' })
    : lineChart(series, { unit: 'm' });
  return `<section class="page-head">
    <p class="eyebrow">Population</p>
    <h1>Fewer people, older people</h1>
    <p class="lede">Japan’s population has fallen every year since 2011, and nearly three in ten
    residents are now aged 65 or over — the highest share of any country.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Total population, millions</h2>
      <div class="controls" role="group" aria-label="Chart type">
        <button type="button" data-action="popchart" data-value="line" class="${state.popChart === 'line' ? 'active' : ''}">Line</button>
        <button type="button" data-action="popchart" data-value="bar" class="${state.popChart === 'bar' ? 'active' : ''}">Bars</button>
      </div>
      ${rangeButtons(state.popRange, 'pop')}
    </div>
    ${chart}
    ${sourceLine('Statistics Bureau of Japan, Population Estimates, 2015–2024 (2020: Population Census).')}
    <p>Change 2015–2024: ${(POPULATION_SERIES[0].value - POPULATION_SERIES[9].value).toFixed(2)} million fewer people (−2.4%).</p>
  </section>
  <section class="split">
    <article class="panel">
      <h2>Who lives here, 2024</h2>
      ${shareBars(AGE_STRUCTURE_2024)}
      ${sourceLine('Statistics Bureau of Japan, Population Estimates, October 2024.')}
      <p>Children under 15 are 11.2% of the population; people 65 and over are 29.3%.
      The working-age share, 15–64, is 59.6% and still falling.</p>
    </article>
    <article class="panel">
      <h2>Fewer births each year</h2>
      <p>Total fertility rate, children per woman. The replacement level is about 2.1.</p>
      ${lineChart(FERTILITY_SERIES, { color: '#c8102e' })}
      ${sourceLine('Ministry of Health, Labour and Welfare, Vital Statistics, 2018–2023.')}
      <p>Births in 2023 were 727,277 — the fewest since records began in 1899 — and the
      fertility rate fell to 1.20, a record low.</p>
    </article>
  </section>
  <section class="panel">
    <h2>What this means</h2>
    <ul class="takeaways">
      <li><strong>Median age 49.5 years (2024, UN).</strong> Half the population is older than 49 — the oldest median age in the world.</li>
      <li><strong>Deaths outnumber births by roughly two to one.</strong> In 2023 there were 1.58 million deaths against 0.73 million births (MHLW, Vital Statistics 2023).</li>
      <li><strong>Tokyo keeps growing while the regions shrink.</strong> The capital region gains residents even as the national total falls — see <a href="#/regions">Regions</a>.</li>
    </ul>
  </section>`;
}

function economy() {
  const seriesMap = {
    gdp: { title: 'Nominal GDP, US$ trillion', data: GDP_SERIES, unit: '', src: 'IMF, World Economic Outlook, October 2025.' },
    growth: { title: 'Real GDP growth, % year on year', data: GDP_GROWTH_SERIES, unit: '%', src: 'Cabinet Office, Annual Report on National Accounts, 2024.' },
    cpi: { title: 'Consumer prices, % change year on year', data: CPI_SERIES, unit: '%', src: 'Statistics Bureau of Japan, Consumer Price Index, 2024.' },
    unemp: { title: 'Unemployment rate, %', data: UNEMPLOYMENT_SERIES, unit: '%', src: 'Statistics Bureau of Japan, Labour Force Survey, 2024.' },
  };
  const picked = seriesMap[state.econSeries];
  const sliced = sliceYears(picked.data, state.econRange);
  const tabs = Object.entries(seriesMap).map(([key, s]) =>
    `<button type="button" data-action="econseries" data-value="${key}" class="${state.econSeries === key ? 'active' : ''}">${s.title.split(',')[0]}</button>`,
  ).join('');
  return `<section class="page-head">
    <p class="eyebrow">Economy</p>
    <h1>A large economy, growing slowly</h1>
    <p class="lede">Japan is the world’s fourth-largest economy. Growth in real terms has averaged
    under 1% a year since 2015, while prices — flat for a decade — rose 2.7% in 2024.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>${picked.title}</h2>${rangeButtons(state.econRange, 'econ')}</div>
    <div class="controls tabs" role="group" aria-label="Choose indicator">${tabs}</div>
    ${lineChart(sliced, { unit: picked.unit, color: state.econSeries === 'growth' ? '#0f766e' : '#1f3a5f' })}
    ${sourceLine(picked.src)}
  </section>
  <section class="split">
    <article class="panel">
      <h2>Trade: exports at a record</h2>
      <p>Exports of goods, trillion yen. 2024 set a record in yen terms, helped by a weak yen.</p>
      ${barChart(EXPORTS_SERIES.map((d) => ({ label: String(d.year), value: d.value })), { unit: '' })}
      ${sourceLine('Ministry of Finance, Trade Statistics of Japan, 2015–2024.')}
      <p>Top export markets in 2024 were the United States, China and South Korea
      (Ministry of Finance, Trade Statistics 2024).</p>
    </article>
    <article class="panel">
      <h2>Jobs and prices</h2>
      <p>Unemployment has stayed between 2.4% and 3.4% for a decade — low by the standards
      of any large economy. Inflation, near zero for years, reached 3.3% in 2023 before
      easing to 2.7% in 2024.</p>
      <dl class="kv">
        <div><dt>Unemployment, 2024</dt><dd>2.5%</dd></div>
        <div><dt>Consumer prices, 2024</dt><dd>+2.7% year on year</dd></div>
        <div><dt>Real GDP growth, 2024</dt><dd>−0.1%</dd></div>
        <div><dt>Nominal GDP per person, 2024</dt><dd>$32,500</dd></div>
        <div><dt>Government debt, 2024</dt><dd>236.7% of GDP</dd></div>
        <div><dt>Exports, 2024</dt><dd>¥107.9 trillion</dd></div>
      </dl>
      ${sourceLine('Statistics Bureau of Japan; Cabinet Office; IMF, World Economic Outlook, October 2025; Ministry of Finance.')}
    </article>
  </section>`;
}

function health() {
  const male = LIFE_EXPECTANCY_SERIES.map((d) => ({ year: d.year, value: d.male }));
  const female = LIFE_EXPECTANCY_SERIES.map((d) => ({ year: d.year, value: d.female }));
  return `<section class="page-head">
    <p class="eyebrow">Health</p>
    <h1>The longest lives on earth</h1>
    <p class="lede">Life expectancy in Japan is 84.0 years — the highest of any large country.
    The gap between men and women is about six years, and it has barely moved in a decade.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Life expectancy at birth, years</h2></div>
    ${dualLineChart(male, female, 'Men', 'Women', {})}
    ${sourceLine('Ministry of Health, Labour and Welfare, Abridged Life Tables, 2015–2023.')}
    <p>In 2023 a newborn boy could expect 81.1 years and a newborn girl 87.1 years.
    Life expectancy dipped in 2022, during the pandemic, then recovered in 2023.</p>
  </section>
  <section aria-label="Health indicators"><div class="fact-grid">${HEALTH_FACTS.map(card).join('')}</div></section>
  <section class="panel">
    <h2>Environment, in the same breath</h2>
    <p>Health and the environment share this page because the air and the climate shape
    how long people live. Japan’s emissions and energy mix:</p>
    <div class="fact-grid">${ENVIRONMENT_FACTS.map(card).join('')}</div>
  </section>`;
}

function education() {
  return `<section class="page-head">
    <p class="eyebrow">Education</p>
    <h1>Schooled, and scoring near the top</h1>
    <p class="lede">Nearly all young Japanese finish upper secondary school, two in three hold a
    tertiary qualification, and 15-year-olds scored among the best in the OECD’s PISA 2022 tests.</p>
  </section>
  <section aria-label="Education indicators"><div class="fact-grid">${EDUCATION_FACTS.map(card).join('')}</div></section>
  <section class="panel">
    <h2>How to read these numbers</h2>
    <ul class="takeaways">
      <li><strong>Tertiary attainment (65%, 2023)</strong> counts degrees and equivalent qualifications among 25- to 34-year-olds. Japan is above the OECD average of 47% (OECD, Education at a Glance 2024).</li>
      <li><strong>PISA scores (2022)</strong> are mean scores for 15-year-olds. Japan ranked in the top five of OECD countries in mathematics and science, and near the top in reading (OECD, PISA 2022 Results).</li>
      <li><strong>School is compulsory</strong> for nine years — six of primary and three of lower secondary — and over 98% of pupils continue to upper secondary school (MEXT, School Basic Survey 2024).</li>
    </ul>
    ${sourceLine('OECD, Education at a Glance 2024 and PISA 2022 Results; MEXT, School Basic Survey 2024.')}
  </section>`;
}

function sortRows(rows) {
  const { key, dir } = state.regionSort;
  return [...rows].sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'string') return dir * av.localeCompare(bv);
    return dir * (av - bv);
  });
}

function regions() {
  const q = state.regionQuery.trim().toLowerCase();
  const filtered = PREFECTURES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const rows = sortRows(filtered);
  const sel = PREFECTURES.find((p) => p.name === state.selectedPrefecture) ?? PREFECTURES[0];
  const totalTop10 = PREFECTURES.reduce((s, p) => s + p.population, 0);
  const arrow = (key) => (state.regionSort.key === key ? (state.regionSort.dir === 1 ? ' ▲' : ' ▼') : '');
  return `<section class="page-head">
    <p class="eyebrow">Regions</p>
    <h1>Ten prefectures, two-thirds of Japan</h1>
    <p class="lede">The ten largest prefectures hold ${totalTop10.toFixed(2)} million people —
    ${(totalTop10 / 124.09 * 100).toFixed(1)}% of the country — on a fraction of its land.
    Click a row to see that prefecture in detail.</p>
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Largest prefectures, 1 Oct 2024</h2>
      <label class="search">Search <input type="search" id="region-search" placeholder="Prefecture or capital…" value="${state.regionQuery.replace(/"/g, '&quot;')}" aria-label="Search prefectures"></label>
    </div>
    ${barChart(PREFECTURES.map((p) => ({ label: p.name, value: p.population })), { unit: 'm', height: 260 })}
    ${sourceLine('Statistics Bureau of Japan, Population Estimates by prefecture, 2024.')}
    <table class="data-table clickable"><thead><tr>
      <th><button type="button" data-action="sort" data-key="name">Prefecture${arrow('name')}</button></th>
      <th><button type="button" data-action="sort" data-key="capital">Capital${arrow('capital')}</button></th>
      <th><button type="button" data-action="sort" data-key="population">Population (m)${arrow('population')}</button></th>
      <th><button type="button" data-action="sort" data-key="area">Area (km²)${arrow('area')}</button></th>
      <th><button type="button" data-action="sort" data-key="density">Density (/km²)${arrow('density')}</button></th>
    </tr></thead><tbody>
      ${rows.map((p) => `<tr data-action="select-pref" data-name="${p.name}" class="${p.name === sel.name ? 'selected' : ''}" tabindex="0"><td>${p.name}</td><td>${p.capital}</td><td>${p.population.toFixed(2)}</td><td>${p.area.toLocaleString('en-US')}</td><td>${p.density.toLocaleString('en-US')}</td></tr>`).join('') ||
        '<tr><td colspan="5">No prefecture matches that search.</td></tr>'}
    </tbody></table>
    ${sourceLine('Statistics Bureau of Japan, Population Estimates by prefecture, 2024. Density computed from published population and area.')}
  </section>
  <section class="panel detail">
    <h2>${sel.name} in detail</h2>
    <dl class="kv">
      <div><dt>Capital</dt><dd>${sel.capital}</dd></div>
      <div><dt>Population, 1 Oct 2024</dt><dd>${sel.population.toFixed(2)} million</dd></div>
      <div><dt>Share of Japan</dt><dd>${(sel.population / 124.09 * 100).toFixed(1)}%</dd></div>
      <div><dt>Land area</dt><dd>${sel.area.toLocaleString('en-US')} km²</dd></div>
      <div><dt>Density</dt><dd>${sel.density.toLocaleString('en-US')} people per km²</dd></div>
    </dl>
    <p>${sel.name === 'Hokkaido'
      ? 'Hokkaido is the outlier: the largest prefecture by far, and the emptiest — 61 people per km² against 6,463 in Tokyo.'
      : sel.name === 'Tokyo'
        ? 'Tokyo holds 11.4% of Japan on 0.6% of its land, and its population is still growing while the country shrinks.'
        : `${sel.name} is one of Japan’s ten largest prefectures, holding ${(sel.population / 124.09 * 100).toFixed(1)}% of the national population.`}</p>
    ${sourceLine('Statistics Bureau of Japan, Population Estimates by prefecture, 2024.')}
  </section>`;
}

function sources() {
  return `<section class="page-head">
    <p class="eyebrow">Sources &amp; methods</p>
    <h1>Where every number comes from</h1>
    <p class="lede">Each figure on this site names its publisher and year where it appears.
    This page lists every source in one place, and how the numbers were handled.</p>
  </section>
  <section class="panel">
    <h2>Sources</h2>
    <table class="data-table"><thead><tr><th>Publisher</th><th>Publication</th><th>Year</th><th>What it covers</th></tr></thead><tbody>
      ${SOURCES.map((s) => `<tr><td>${s.publisher}</td><td>${s.title}</td><td>${s.year}</td><td>${s.covers}</td></tr>`).join('')}
    </tbody></table>
  </section>
  <section class="panel">
    <h2>Methods and notes</h2>
    <ul class="takeaways">
      <li><strong>Nothing is fetched.</strong> All figures are copied into this site’s own files; the site makes no network request, so the numbers are exactly the ones listed here.</li>
      <li><strong>Rounding.</strong> Figures are shown as published. Population density is computed from the published population and land area, then rounded to whole people per km².</li>
      <li><strong>Reference dates differ.</strong> Population figures are for 1 October of the year named; flow figures (GDP, trade, births) cover the whole calendar year named, or the fiscal year where stated.</li>
      <li><strong>Currency.</strong> GDP is shown in US dollars as the IMF publishes it; trade is shown in yen as the Ministry of Finance publishes it. No conversion of our own is applied.</li>
      <li><strong>Corrections.</strong> If a source revises a figure, this site’s copy becomes out of date. The update date is shown on the overview page.</li>
    </ul>
  </section>`;
}

function missing() {
  return `<section class="page-head">
    <p class="eyebrow">Not found</p>
    <h1>That page does not exist</h1>
    <p class="lede">The site has seven pages. Try one of these:</p>
    <nav class="hero-links"><a href="#/">Overview</a><a href="#/population">Population</a><a href="#/economy">Economy</a><a href="#/regions">Regions</a><a href="#/sources">Sources</a></nav>
  </section>`;
}

export function render(route) {
  switch (route) {
    case '/': return overview();
    case '/population': return population();
    case '/economy': return economy();
    case '/health': return health();
    case '/education': return education();
    case '/regions': return regions();
    case '/sources': return sources();
    default: return missing();
  }
}

export function titles(route) {
  const map = {
    '/': 'Japan in numbers',
    '/population': 'Population',
    '/economy': 'Economy',
    '/health': 'Health',
    '/education': 'Education',
    '/regions': 'Regions',
    '/sources': 'Sources & methods',
  };
  return map[route] ?? 'Not found';
}
