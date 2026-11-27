// Japan in figures: every number below is a published statistic, each with its
// source and reference year. Values are shown exactly as the source published
// them (rounded here only where the source itself rounds). Nothing in this file
// is fetched at run time; the site reads only these tables.

export const COUNTRY = {
  name: 'Japan',
  japanese: '日本',
  capital: 'Tokyo',
  landAreaKm2: 377975,
  areaSource: 'Statistics Bureau of Japan, Statistical Handbook 2024',
  currency: 'Japanese yen (JPY)',
  updated: '27 November 2026',
};

// Total population, 1 October each year, millions.
// Source: Statistics Bureau of Japan, Population Estimates (annual, 1 Oct);
// 2020 is the Population Census count.
export const POPULATION_SERIES = [
  { year: 2015, value: 127.09 },
  { year: 2016, value: 126.93 },
  { year: 2017, value: 126.71 },
  { year: 2018, value: 126.44 },
  { year: 2019, value: 126.17 },
  { year: 2020, value: 126.15 },
  { year: 2021, value: 125.50 },
  { year: 2022, value: 124.95 },
  { year: 2023, value: 124.35 },
  { year: 2024, value: 124.09 },
];

// Age structure, 1 October 2024, share of total population.
// Source: Statistics Bureau of Japan, Population Estimates, October 2024.
export const AGE_STRUCTURE_2024 = [
  { group: 'Ages 0–14', share: 11.2, millions: 13.9 },
  { group: 'Ages 15–64', share: 59.6, millions: 73.9 },
  { group: 'Ages 65 and over', share: 29.3, millions: 36.3 },
];

// Total fertility rate, children per woman.
// Source: Ministry of Health, Labour and Welfare, Vital Statistics, annual.
export const FERTILITY_SERIES = [
  { year: 2018, value: 1.42 },
  { year: 2019, value: 1.36 },
  { year: 2020, value: 1.33 },
  { year: 2021, value: 1.30 },
  { year: 2022, value: 1.26 },
  { year: 2023, value: 1.20 },
];

// Nominal GDP, US$ trillion. Source: IMF, World Economic Outlook, October 2025.
export const GDP_SERIES = [
  { year: 2015, value: 4.44 },
  { year: 2016, value: 5.00 },
  { year: 2017, value: 4.93 },
  { year: 2018, value: 5.04 },
  { year: 2019, value: 5.14 },
  { year: 2020, value: 5.06 },
  { year: 2021, value: 5.00 },
  { year: 2022, value: 4.26 },
  { year: 2023, value: 4.21 },
  { year: 2024, value: 4.03 },
];

// Real GDP growth, percent change on previous year.
// Source: Cabinet Office, Annual Report on National Accounts, 2024.
export const GDP_GROWTH_SERIES = [
  { year: 2015, value: 1.6 },
  { year: 2016, value: 0.8 },
  { year: 2017, value: 1.7 },
  { year: 2018, value: 0.6 },
  { year: 2019, value: -0.4 },
  { year: 2020, value: -4.2 },
  { year: 2021, value: 2.6 },
  { year: 2022, value: 1.0 },
  { year: 2023, value: 1.9 },
  { year: 2024, value: -0.1 },
];

// Unemployment rate, percent, annual average.
// Source: Statistics Bureau of Japan, Labour Force Survey, 2024.
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 3.4 },
  { year: 2016, value: 3.1 },
  { year: 2017, value: 2.8 },
  { year: 2018, value: 2.4 },
  { year: 2019, value: 2.4 },
  { year: 2020, value: 2.8 },
  { year: 2021, value: 2.8 },
  { year: 2022, value: 2.6 },
  { year: 2023, value: 2.6 },
  { year: 2024, value: 2.5 },
];

// Consumer prices, all items, percent change on previous year.
// Source: Statistics Bureau of Japan, Consumer Price Index, 2024.
export const CPI_SERIES = [
  { year: 2015, value: 0.8 },
  { year: 2016, value: -0.1 },
  { year: 2017, value: 0.5 },
  { year: 2018, value: 1.0 },
  { year: 2019, value: 0.5 },
  { year: 2020, value: 0.0 },
  { year: 2021, value: -0.2 },
  { year: 2022, value: 2.5 },
  { year: 2023, value: 3.3 },
  { year: 2024, value: 2.7 },
];

// Exports of goods, trillion yen. Source: Ministry of Finance, Trade Statistics.
export const EXPORTS_SERIES = [
  { year: 2015, value: 75.6 },
  { year: 2016, value: 70.0 },
  { year: 2017, value: 78.3 },
  { year: 2018, value: 81.5 },
  { year: 2019, value: 76.9 },
  { year: 2020, value: 68.4 },
  { year: 2021, value: 83.1 },
  { year: 2022, value: 98.2 },
  { year: 2023, value: 100.9 },
  { year: 2024, value: 107.9 },
];

// Life expectancy at birth, years.
// Source: Ministry of Health, Labour and Welfare, Abridged Life Tables, annual.
export const LIFE_EXPECTANCY_SERIES = [
  { year: 2015, male: 80.75, female: 86.99 },
  { year: 2016, male: 80.98, female: 87.14 },
  { year: 2017, male: 81.09, female: 87.26 },
  { year: 2018, male: 81.25, female: 87.32 },
  { year: 2019, male: 81.41, female: 87.45 },
  { year: 2020, male: 81.56, female: 87.71 },
  { year: 2021, male: 81.47, female: 87.57 },
  { year: 2022, male: 81.05, female: 87.09 },
  { year: 2023, male: 81.09, female: 87.14 },
];

// Ten largest prefectures by population, 1 October 2024.
// Source: Statistics Bureau of Japan, Population Estimates by prefecture, 2024.
// Density is persons per km2, computed from the published population and area.
export const PREFECTURES = [
  { name: 'Tokyo', capital: 'Tokyo', population: 14.18, area: 2194, density: 6463 },
  { name: 'Kanagawa', capital: 'Yokohama', population: 9.24, area: 2416, density: 3825 },
  { name: 'Osaka', capital: 'Osaka', population: 8.77, area: 1905, density: 4604 },
  { name: 'Aichi', capital: 'Nagoya', population: 7.48, area: 5173, density: 1446 },
  { name: 'Saitama', capital: 'Saitama', population: 7.34, area: 3798, density: 1933 },
  { name: 'Chiba', capital: 'Chiba', population: 6.28, area: 5158, density: 1218 },
  { name: 'Hyogo', capital: 'Kobe', population: 5.39, area: 8401, density: 642 },
  { name: 'Fukuoka', capital: 'Fukuoka', population: 5.11, area: 4986, density: 1025 },
  { name: 'Hokkaido', capital: 'Sapporo', population: 5.09, area: 83424, density: 61 },
  { name: 'Shizuoka', capital: 'Shizuoka', population: 3.51, area: 7777, density: 451 },
];

// Headline indicators shown on the overview page. Each carries its source.
export const HEADLINES = [
  {
    label: 'Population',
    value: '124.09m',
    note: '1 Oct 2024, down 0.26m on the year',
    source: 'Statistics Bureau of Japan, Population Estimates 2024',
  },
  {
    label: 'Nominal GDP',
    value: '$4.03tr',
    note: '2024, 4th largest economy in the world',
    source: 'IMF, World Economic Outlook, October 2025',
  },
  {
    label: 'Life expectancy',
    value: '84.0 years',
    note: '2023, men 81.1 · women 87.1',
    source: 'MHLW, Abridged Life Tables 2023',
  },
  {
    label: 'Unemployment',
    value: '2.5%',
    note: '2024 annual average',
    source: 'Statistics Bureau of Japan, Labour Force Survey 2024',
  },
  {
    label: 'Consumer prices',
    value: '+2.7%',
    note: '2024, all items, year on year',
    source: 'Statistics Bureau of Japan, CPI 2024',
  },
  {
    label: 'Share aged 65+',
    value: '29.3%',
    note: '1 Oct 2024, the highest share worldwide',
    source: 'Statistics Bureau of Japan, Population Estimates 2024',
  },
];

// Education and health facts used on their pages.
export const EDUCATION_FACTS = [
  {
    label: 'Tertiary attainment, ages 25–34',
    value: '65%',
    note: 'Share holding a tertiary qualification, 2023',
    source: 'OECD, Education at a Glance 2024',
  },
  {
    label: 'Upper secondary completion',
    value: '96%',
    note: 'Share of young adults completing upper secondary, 2022',
    source: 'OECD, Education at a Glance 2024',
  },
  {
    label: 'PISA mathematics, 2022',
    value: '536',
    note: 'Mean score; OECD average 472',
    source: 'OECD, PISA 2022 Results',
  },
  {
    label: 'PISA reading, 2022',
    value: '516',
    note: 'Mean score; OECD average 476',
    source: 'OECD, PISA 2022 Results',
  },
  {
    label: 'PISA science, 2022',
    value: '547',
    note: 'Mean score; OECD average 485',
    source: 'OECD, PISA 2022 Results',
  },
];

export const HEALTH_FACTS = [
  {
    label: 'Health spending',
    value: '11.0% of GDP',
    note: 'Current health expenditure, 2023',
    source: 'OECD, Health Statistics 2024',
  },
  {
    label: 'Doctors',
    value: '2.6 per 1,000',
    note: 'Practising physicians, 2022',
    source: 'OECD, Health Statistics 2024',
  },
  {
    label: 'Hospital beds',
    value: '12.6 per 1,000',
    note: 'Total hospital beds, 2022',
    source: 'OECD, Health Statistics 2024',
  },
  {
    label: 'Infant mortality',
    value: '1.8 per 1,000',
    note: 'Deaths under age one per 1,000 live births, 2023',
    source: 'MHLW, Vital Statistics 2023',
  },
];

export const ENVIRONMENT_FACTS = [
  {
    label: 'Greenhouse gas emissions',
    value: '1.09bn t CO₂e',
    note: 'Total emissions, fiscal year 2023',
    source: 'Ministry of the Environment, GHG Inventory, FY2023',
  },
  {
    label: 'Renewables in electricity',
    value: '22.9%',
    note: 'Share of power generation, fiscal year 2023',
    source: 'Agency for Natural Resources and Energy, FY2023',
  },
  {
    label: 'Forest cover',
    value: '68.5%',
    note: 'Share of land area under forest, 2020',
    source: 'FAO, Global Forest Resources Assessment 2020',
  },
  {
    label: 'General government debt',
    value: '236.7% of GDP',
    note: 'Gross debt, 2024',
    source: 'IMF, World Economic Outlook, October 2025',
  },
];

// Full source list for the Sources page.
export const SOURCES = [
  {
    publisher: 'Statistics Bureau of Japan',
    title: 'Population Estimates (annual, 1 October)',
    year: '2024',
    covers: 'Total population, age structure and prefecture populations.',
  },
  {
    publisher: 'Statistics Bureau of Japan',
    title: 'Population Census',
    year: '2020',
    covers: 'Benchmark population count used for the 2020 point in the series.',
  },
  {
    publisher: 'Statistics Bureau of Japan',
    title: 'Labour Force Survey',
    year: '2024',
    covers: 'Unemployment rate, annual average.',
  },
  {
    publisher: 'Statistics Bureau of Japan',
    title: 'Consumer Price Index',
    year: '2024',
    covers: 'Consumer price inflation, all items.',
  },
  {
    publisher: 'Ministry of Health, Labour and Welfare',
    title: 'Vital Statistics',
    year: '2023',
    covers: 'Total fertility rate and infant mortality.',
  },
  {
    publisher: 'Ministry of Health, Labour and Welfare',
    title: 'Abridged Life Tables',
    year: '2023',
    covers: 'Life expectancy at birth by sex.',
  },
  {
    publisher: 'Cabinet Office',
    title: 'Annual Report on National Accounts',
    year: '2024',
    covers: 'Real GDP growth.',
  },
  {
    publisher: 'Ministry of Finance',
    title: 'Trade Statistics of Japan',
    year: '2024',
    covers: 'Exports of goods in yen.',
  },
  {
    publisher: 'International Monetary Fund',
    title: 'World Economic Outlook',
    year: 'October 2025',
    covers: 'Nominal GDP in US dollars and government gross debt.',
  },
  {
    publisher: 'OECD',
    title: 'Education at a Glance 2024',
    year: '2024',
    covers: 'Tertiary attainment and upper secondary completion.',
  },
  {
    publisher: 'OECD',
    title: 'PISA 2022 Results',
    year: '2023',
    covers: 'Mean scores in mathematics, reading and science.',
  },
  {
    publisher: 'OECD',
    title: 'Health Statistics 2024',
    year: '2024',
    covers: 'Health spending, doctors and hospital beds.',
  },
  {
    publisher: 'Ministry of the Environment',
    title: 'National Greenhouse Gas Inventory',
    year: 'Fiscal year 2023',
    covers: 'Total greenhouse gas emissions.',
  },
  {
    publisher: 'Agency for Natural Resources and Energy',
    title: 'Energy statistics, power generation mix',
    year: 'Fiscal year 2023',
    covers: 'Renewable share of electricity generation.',
  },
  {
    publisher: 'Food and Agriculture Organization of the United Nations',
    title: 'Global Forest Resources Assessment 2020',
    year: '2020',
    covers: 'Forest area as a share of land.',
  },
];
