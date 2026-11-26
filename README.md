# StatNaija: Nigeria in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/TonyWanders/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/TonyWanders/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

StatNaija is a national statistics site for Nigeria. It is a static site that runs offline in a web browser on desktop and on a phone, from its own files, with no network request.

## What it covers

- Overview: key indicators, population chart 2015-2024, latest releases.
- Population: facts, growth chart with a year-range switch, top states, UN projections to 2050.
- Economy: GDP growth chart 2015-2024, sector shares, inflation, unemployment, debt, trade.
- Health: life expectancy chart, mortality, fertility, HIV, water and births.
- Education: literacy, years of schooling, out-of-school children.
- States: all 36 states and the FCT in a searchable, sortable table with population, area and density.
- Data: search all 30 indicators at once and download them as a CSV file.
- About: country facts, methods, and the full source list.

## Figures

Every figure names its source and year on the page. Sources are the National Bureau of Statistics (NBS), the World Bank, the United Nations, UNESCO, UNDP, UNAIDS, the WHO and the Debt Management Office. Where two official sources disagree, the page says so.

## How to run it

Serve `app/` with any static server, for example `node serve.ts`, then open http://localhost:8080. Or open `app/index.html` from the files. No build step and no network.

## Files

- `app/index.html`: page shell and navigation.
- `app/style.css`: all styling.
- `app/data.js`: every figure, with source and year.
- `app/charts.js`: hand-drawn canvas bar, line and horizontal bar charts.
- `app/views.js`: one render function per page, plus the working controls.
- `app/main.js`: hash router.
- `main.ts`: copies `app/` and `screenshots/` to the output and writes the dossier.
- `screenshots/`: real renders of the site in a browser.

## License

MIT. See LICENSE.
