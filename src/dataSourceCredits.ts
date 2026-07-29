/** Static attribution/credits for the footer + Terms. Mirrors the backend
 *  `services/data_sources.py::DATA_SOURCES` (which is also returned on the bundle
 *  as `data_sources`); kept as a constant so credits render even before a bundle loads. */
export interface DataSourceCredit {
  name: string;
  url: string;
  note: string;
}

export const DATA_SOURCE_CREDITS: DataSourceCredit[] = [
  { name: 'KeepTradeCut', url: 'https://keeptradecut.com/',
    note: 'Dynasty & redraft trade values (operated by Jarkley LLC).' },
  { name: 'Sleeper', url: 'https://sleeper.com/',
    note: 'League, roster, player, stats, projections & research data.' },
  { name: 'FantasyCalc', url: 'https://fantasycalc.com/',
    note: 'Trade values derived from real league trades.' },
  { name: 'nflverse', url: 'https://github.com/nflverse',
    note: 'Official NFL injury reports (licensed CC-BY-4.0).' },
  { name: 'Tank01', url: 'https://tank01.com/',
    note: 'Player news & fantasy projections via the Tank01 NFL API.' },
];

/** Contact for the Terms page. Change to your preferred address. */
export const CONTACT_EMAIL = 'rashaunawarner23@gmail.com';
