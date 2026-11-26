// StatNaija views: one render function per page. Every page is reached by a
// link in the header nav, every figure names its source and year, and every
// control on a page does what it says: chart range buttons, table sorting,
// search filters and the CSV download all work offline.
import { META, KEY, POPULATION, GDP_GROWTH, SECTORS, LIFE_EXPECTANCY, HEALTH, EDUCATION, ECONOMY, POPULATION_FACTS, STATES, RELEASES, SOURCES } from "./data.js";
import { drawBar, drawLine, drawHBar } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function keyCards() {
  return '<div class="cards">' + KEY.map(function (k) {
    return '<article class="card"><div class="label">' + esc(k.label) + '</div>' +
      '<div class="big">' + esc(k.value) + '</div>' +
      '<p><span class="delta ' + k.dir + '">' + esc(k.change) + '</span><br>' + esc(k.note) + '</p></article>';
  }).join("") + '</div>';
}

function indicatorRows(rows) {
  return rows.map(function (r) {
    return '<div class="indicator-row"><span>' + esc(r.label) + '<br><span class="source-note">' + esc(r.source) + '</span></span><b>' + esc(r.value) + '</b></div>';
  }).join("");
}

function releasesList() {
  return '<ul class="release-list">' + RELEASES.map(function (r) {
    return '<li><span class="date">' + esc(r.date) + '</span><br><a href="#/data">' + esc(r.title) + '</a><p>' + esc(r.text) + '</p></li>';
  }).join("") + '</ul>';
}

export const views = {
  home: {
    render: function () {
      return '' +
        '<section class="hero"><p class="kicker" style="color:#e8a317">National Statistics Portal</p>' +
        '<h1>Nigeria in numbers</h1>' +
        '<p>Population, economy, health, education and every state, in one place. ' +
        'Every figure names its source and year, every chart is drawn from the published data, and the whole site works offline.</p>' +
        '<div class="stat-strip">' +
        '<div><b>223.8m</b><span>People, 2024</span></div>' +
        '<div><b>36 + FCT</b><span>States</span></div>' +
        '<div><b>923,768 km2</b><span>Land area</span></div>' +
        '<div><b>1960</b><span>Independence</span></div>' +
        '</div></section>' +
        keyCards() +
        '<section class="panel"><div class="panel-head"><h3>Population, 2015 to 2024</h3><span class="pill">Millions of people</span></div>' +
        '<div class="chart-wrap"><canvas class="chart" id="popChart" aria-label="Bar chart of Nigeria population 2015 to 2024"></canvas></div>' +
        '<p class="chart-note">Source: World Bank, World Development Indicators. Nigeria passed 200 million people in 2020 and grows about 2.4% a year.</p></section>' +
        '<div class="two-col"><section class="panel"><h3>Latest releases</h3>' + releasesList() + '</section>' +
        '<section class="panel"><h3>Start exploring</h3>' +
        '<p><a href="#/economy">Economy</a>: GDP growth, inflation, jobs and debt.</p>' +
        '<p><a href="#/health">Health</a>: life expectancy, mortality and fertility.</p>' +
        '<p><a href="#/education">Education</a>: literacy, schooling and out-of-school children.</p>' +
        '<p><a href="#/regions">States</a>: all 36 states and the FCT, ranked and searchable.</p>' +
        '<p><a href="#/data">Data</a>: search every indicator and download the full table as CSV.</p>' +
        '<p class="source-note">Updated ' + esc(META.updated) + '. Capital: ' + esc(META.capital) + '. Currency: ' + esc(META.currency) + '.</p></section></div>';
    },
    mount: function () {
      drawBar(document.getElementById("popChart"), POPULATION.map(function (p) { return { label: p.year, v: p.v }; }), { decimals: 0 });
    },
  },

  population: {
    render: function () {
      return '' +
        '<p class="kicker">Population</p><h1>223.8 million people</h1>' +
        '<p class="lede">Nigeria is the most populous country in Africa and the sixth most populous in the world. ' +
        'One in five Africans is Nigerian, and the median Nigerian is 18 years old.</p>' +
        '<p class="updated">Source: <strong>World Bank, 2024</strong>. Projections: UN World Population Prospects 2024.</p>' +
        '<div class="cards">' + POPULATION_FACTS.slice(0, 6).map(function (f) {
          return '<article class="card"><div class="label">' + esc(f.label) + '</div><div class="big">' + esc(f.value) + '</div><p>' + esc(f.source) + '</p></article>';
        }).join("") + '</div>' +
        '<section class="panel"><div class="panel-head"><h3>Population growth</h3>' +
        '<span class="seg" id="popRange"><button data-range="all" class="active">All years</button><button data-range="early">2015-2019</button><button data-range="late">2020-2024</button></span></div>' +
        '<div class="chart-wrap"><canvas class="chart" id="popChart2"></canvas></div>' +
        '<p class="chart-note">Source: World Bank, World Development Indicators. Use the buttons to change the years shown.</p></section>' +
        '<h2>Where people live</h2>' +
        '<p>The five largest states hold about a quarter of the country. Lagos is the smallest state by land and the second largest by people, at about 3,600 people per km2.</p>' +
        '<div class="table-wrap"><table><thead><tr><th>State</th><th>Capital</th><th class="num">People (millions)</th><th class="num">Area (km2)</th><th class="num">Density per km2</th></tr></thead><tbody>' +
        STATES.slice(0, 5).map(function (s) {
          return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.capital) + '</td><td class="num">' + s.pop.toFixed(1) + '</td><td class="num">' + s.area.toLocaleString("en-US") + '</td><td class="num">' + Math.round((s.pop * 1000000) / s.area).toLocaleString("en-US") + '</td></tr>';
        }).join("") + '</tbody></table></div>' +
        '<p><a class="btn" href="#/regions">See all 36 states and the FCT</a></p>' +
        '<div class="callout"><p><strong>Looking ahead:</strong> the UN projects 262.6 million people by 2030 and 377.5 million by 2050. ' +
        'At that point Nigeria would be the third most populous country in the world. Source: UN World Population Prospects 2024.</p></div>';
    },
    mount: function () {
      const canvas = document.getElementById("popChart2");
      const draw = function (rows) { drawBar(canvas, rows.map(function (p) { return { label: p.year, v: p.v }; }), { decimals: 0 }); };
      draw(POPULATION);
      document.getElementById("popRange").addEventListener("click", function (e) {
        const b = e.target.closest("button");
        if (!b) return;
        document.querySelectorAll("#popRange button").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        if (b.dataset.range === "early") draw(POPULATION.slice(0, 5));
        else if (b.dataset.range === "late") draw(POPULATION.slice(5));
        else draw(POPULATION);
      });
    },
  },

  economy: {
    render: function () {
      return '' +
        '<p class="kicker">Economy</p><h1>A $187.8 billion economy</h1>' +
        '<p class="lede">Nigeria has the fourth largest economy in Africa by GDP in dollars. Growth has returned since the 2016 and 2020 recessions, ' +
        'but the 2023 naira devaluation cut the dollar value of GDP sharply, so the growth rate matters more than the dollar total.</p>' +
        '<p class="updated">Sources: <strong>World Bank, 2023</strong> and <strong>NBS, 2024</strong>.</p>' +
        '<div class="cards">' +
        '<article class="card"><div class="label">GDP growth, 2024</div><div class="big">3.4%</div><p>NBS, 2024. Fastest since 2021.</p></article>' +
        '<article class="card"><div class="label">Inflation, Dec 2024</div><div class="big">34.80%</div><p>NBS Consumer Price Index, year on year.</p></article>' +
        '<article class="card"><div class="label">Unemployment</div><div class="big">5.0%</div><p>NBS Labour Force Survey, Q3 2023.</p></article></div>' +
        '<section class="panel"><div class="panel-head"><h3>Real GDP growth, % per year</h3><span class="pill">2015-2024</span></div>' +
        '<div class="chart-wrap"><canvas class="chart" id="gdpChart"></canvas></div>' +
        '<p class="chart-note">Source: World Bank and NBS. The dashed line is zero: 2016 and 2020 were recessions, in 2016 after the oil price fall and in 2020 during COVID-19.</p></section>' +
        '<section class="panel"><div class="panel-head"><h3>What makes up GDP</h3><span class="pill">Shares, 2023</span></div>' +
        '<div class="chart-wrap"><canvas class="chart" id="sectorChart" style="height:220px"></canvas></div>' +
        '<p class="chart-note">Source: NBS, 2023, rounded shares. Services, led by trade, telecoms and finance, are more than half the economy. Crude oil is about 89% of goods exports, so oil prices still move the whole economy.</p></section>' +
        '<h2>Key economic indicators</h2>' + indicatorRows(ECONOMY) +
        '<div class="callout"><p><strong>Reading the dollar GDP:</strong> GDP was $476.5 billion in 2022 and $187.8 billion in 2023. ' +
        'The economy did not shrink by half; the naira was devalued in 2023, so the same naira output is worth fewer dollars. Judge Nigeria by growth in naira, not by the dollar total.</p></div>';
    },
    mount: function () {
      drawLine(document.getElementById("gdpChart"), GDP_GROWTH.map(function (g) { return { label: g.year, v: g.v }; }), { decimals: 1, unit: "%", baseline: true });
      drawHBar(document.getElementById("sectorChart"), SECTORS, {});
    },
  },

  health: {
    render: function () {
      return '' +
        '<p class="kicker">Health</p><h1>Health in Nigeria</h1>' +
        '<p class="lede">Life expectancy has risen slowly, from 52.2 years in 2015 to 52.7 in 2022, but it is still among the lowest in the world. ' +
        'Child and maternal deaths remain high, and are the clearest measure of what the health system must fix.</p>' +
        '<p class="updated">Sources: <strong>World Bank, 2022</strong>; maternal mortality <strong>WHO/UN MMEIG, 2020</strong>.</p>' +
        '<div class="cards">' +
        '<article class="card"><div class="label">Life expectancy</div><div class="big">52.7 years</div><p>At birth, both sexes. World Bank, 2022.</p></article>' +
        '<article class="card"><div class="label">Under-5 mortality</div><div class="big">111</div><p>Deaths per 1,000 live births. World Bank, 2022.</p></article>' +
        '<article class="card"><div class="label">Maternal mortality</div><div class="big">1,047</div><p>Deaths per 100,000 live births. WHO/UN, 2020.</p></article></div>' +
        '<section class="panel"><div class="panel-head"><h3>Life expectancy at birth, years</h3><span class="pill">2015-2022</span></div>' +
        '<div class="chart-wrap"><canvas class="chart" id="lifeChart"></canvas></div>' +
        '<p class="chart-note">Source: World Bank, World Development Indicators. The gain over seven years is half a year; compare with the world average of about 71 years.</p></section>' +
        '<h2>Key health indicators</h2>' + indicatorRows(HEALTH) +
        '<div class="callout"><p><strong>What to watch:</strong> skilled attendance at birth is 43%, and only 27% of people use safely managed drinking water. ' +
        'Both are levers that move infant and maternal deaths faster than hospital building alone.</p></div>';
    },
    mount: function () {
      drawLine(document.getElementById("lifeChart"), LIFE_EXPECTANCY.map(function (l) { return { label: l.year, v: l.v }; }), { decimals: 1 });
    },
  },

  education: {
    render: function () {
      return '' +
        '<p class="kicker">Education</p><h1>Education in Nigeria</h1>' +
        '<p class="lede">Six in ten adults can read and write, and three in four young people can. But about 20 million children are out of school, ' +
        'the highest number of any country, and the average adult has only 7.2 years of schooling.</p>' +
        '<p class="updated">Sources: <strong>UNESCO, 2018 and 2022</strong>; <strong>UNDP, 2023/24</strong>.</p>' +
        '<div class="cards">' +
        '<article class="card"><div class="label">Adult literacy</div><div class="big">62.0%</div><p>Ages 15 and over. UNESCO, 2018.</p></article>' +
        '<article class="card"><div class="label">Youth literacy</div><div class="big">75.2%</div><p>Ages 15 to 24. UNESCO, 2018.</p></article>' +
        '<article class="card"><div class="label">Out of school</div><div class="big">~20m</div><p>Children. UNESCO, 2022.</p></article></div>' +
        '<h2>Key education indicators</h2>' + indicatorRows(EDUCATION) +
        '<div class="callout"><p><strong>The gap to close:</strong> children are expected to spend 10.2 years in school, but adults average 7.2. ' +
        'That 3-year gap is the schooling lost to drop-out, late entry and children who never enrol.</p></div>' +
        '<h2>Schooling at a glance</h2>' +
        '<p>Primary school is free and compulsory under the Universal Basic Education programme, yet 37 pupils share one teacher on average, ' +
        'and only 5.1% of public spending goes to education (World Bank, 2021). Primary completion is 76% (World Bank, 2022).</p>';
    },
    mount: function () {},
  },

  regions: {
    render: function () {
      return '' +
        '<p class="kicker">States</p><h1>All 36 states and the FCT</h1>' +
        '<p class="lede">Nigeria has 36 states and the Federal Capital Territory, Abuja. Search for a state, or click a column heading to sort the table. ' +
        'Populations are 2024 projections; areas are the published state areas.</p>' +
        '<p class="updated">Source: <strong>National Population Commission projections, 2024</strong>.</p>' +
        '<div class="toolbar"><input type="search" id="stateSearch" placeholder="Search states or capitals..." aria-label="Search states">' +
        '<span class="source-note" id="stateCount"></span></div>' +
        '<div class="table-wrap"><table id="stateTable"><thead><tr>' +
        '<th><button data-sort="name">State</button></th>' +
        '<th><button data-sort="capital">Capital</button></th>' +
        '<th class="num"><button data-sort="pop">People (millions)</button></th>' +
        '<th class="num"><button data-sort="area">Area (km2)</button></th>' +
        '<th class="num"><button data-sort="density">Density per km2</button></th>' +
        '</tr></thead><tbody id="stateBody"></tbody></table></div>' +
        '<p class="source-note">Density is people divided by area. Lagos is the densest state by far; Taraba and Borno are the least dense. ' +
        'State populations are projections from the 2006 census base, so treat small differences between states as approximate.</p>';
    },
    mount: function () {
      const body = document.getElementById("stateBody");
      const count = document.getElementById("stateCount");
      let sortKey = "pop";
      let sortDir = -1;
      let query = "";
      const rows = function () {
        let list = STATES.map(function (s) {
          return { name: s.name, capital: s.capital, pop: s.pop, area: s.area, density: (s.pop * 1000000) / s.area };
        });
        if (query) {
          const q = query.toLowerCase();
          list = list.filter(function (s) { return s.name.toLowerCase().indexOf(q) !== -1 || s.capital.toLowerCase().indexOf(q) !== -1; });
        }
        list.sort(function (a, b) {
          const av = a[sortKey], bv = b[sortKey];
          if (typeof av === "string") return sortDir * av.localeCompare(bv);
          return sortDir * (av - bv);
        });
        return list;
      };
      const render = function () {
        const list = rows();
        body.innerHTML = list.map(function (s) {
          return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.capital) + '</td><td class="num">' + s.pop.toFixed(1) + '</td><td class="num">' + s.area.toLocaleString("en-US") + '</td><td class="num">' + Math.round(s.density).toLocaleString("en-US") + '</td></tr>';
        }).join("") || '<tr><td colspan="5" class="empty">No state matches that search.</td></tr>';
        count.textContent = list.length + " of 37 shown";
      };
      document.getElementById("stateSearch").addEventListener("input", function (e) { query = e.target.value; render(); });
      document.querySelectorAll("#stateTable th button").forEach(function (b) {
        b.addEventListener("click", function () {
          const k = b.dataset.sort;
          if (sortKey === k) sortDir = -sortDir;
          else { sortKey = k; sortDir = k === "name" || k === "capital" ? 1 : -1; }
          render();
        });
      });
      render();
    },
  },

  data: {
    render: function () {
      return '' +
        '<p class="kicker">Data</p><h1>Every indicator, in one table</h1>' +
        '<p class="lede">Search all 30 indicators on this site at once, then download the full set as a CSV file for your own spreadsheet. ' +
        'The download is generated on your device; nothing leaves your browser.</p>' +
        '<div class="toolbar"><input type="search" id="dataSearch" placeholder="Search indicators, for example inflation or literacy..." aria-label="Search indicators">' +
        '<button class="btn" id="csvBtn">Download all indicators as CSV</button></div>' +
        '<p class="source-note" id="dataCount"></p>' +
        '<div id="dataResults"></div>' +
        '<h2>Sources</h2>' +
        '<div class="table-wrap"><table><thead><tr><th>Source</th><th>What it supplies</th></tr></thead><tbody>' +
        SOURCES.map(function (s) { return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.what) + '</td></tr>'; }).join("") +
        '</tbody></table></div>';
    },
    mount: function () {
      const all = [];
      [["Population", POPULATION_FACTS], ["Economy", ECONOMY], ["Health", HEALTH], ["Education", EDUCATION]].forEach(function (pair) {
        pair[1].forEach(function (r) { all.push({ section: pair[0], label: r.label, value: r.value, source: r.source }); });
      });
      const results = document.getElementById("dataResults");
      const count = document.getElementById("dataCount");
      const show = function (q) {
        const list = q ? all.filter(function (r) {
          const hay = (r.section + " " + r.label + " " + r.value + " " + r.source).toLowerCase();
          return hay.indexOf(q.toLowerCase()) !== -1;
        }) : all;
        results.innerHTML = list.map(function (r) {
          return '<div class="indicator-row"><span><span class="badge">' + esc(r.section) + '</span> ' + esc(r.label) + '<br><span class="source-note">' + esc(r.source) + '</span></span><b>' + esc(r.value) + '</b></div>';
        }).join("") || '<p class="empty">No indicator matches that search.</p>';
        count.textContent = list.length + " of " + all.length + " indicators shown";
      };
      document.getElementById("dataSearch").addEventListener("input", function (e) { show(e.target.value); });
      document.getElementById("csvBtn").addEventListener("click", function () {
        const head = "section,indicator,value,source\n";
        const body = all.map(function (r) {
          const q = function (s) { return '"' + String(s).replace(/"/g, '""') + '"'; };
          return [q(r.section), q(r.label), q(r.value), q(r.source)].join(",");
        }).join("\n");
        const blob = new Blob([head + body + "\n"], { type: "text/csv" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "statnaija-indicators.csv";
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      });
      show("");
    },
  },

  about: {
    render: function () {
      return '' +
        '<p class="kicker">About</p><h1>About StatNaija</h1>' +
        '<p class="lede">StatNaija is an independent portal that puts Nigeria’s official statistics where anyone can find them: ' +
        'population, economy, health, education and every state, each figure with its source and year.</p>' +
        '<h2>Country facts</h2>' +
        '<div class="cards">' +
        '<article class="card"><div class="label">Capital</div><div class="big">Abuja</div><p>Federal Capital Territory, since 1991.</p></article>' +
        '<article class="card"><div class="label">Land area</div><div class="big">923,768 km2</div><p>32nd largest country in the world.</p></article>' +
        '<article class="card"><div class="label">States</div><div class="big">36 + FCT</div><p>774 local government areas.</p></article>' +
        '<article class="card"><div class="label">Independence</div><div class="big">1 Oct 1960</div><p>From the United Kingdom.</p></article>' +
        '<article class="card"><div class="label">Currency</div><div class="big">Naira (NGN)</div><p>Symbol: ₦.</p></article>' +
        '<article class="card"><div class="label">Official language</div><div class="big">English</div><p>Over 500 languages are spoken.</p></article></div>' +
        '<h2>How the figures are chosen</h2>' +
        '<p>Each figure comes from the most recent published value of its official source: the National Bureau of Statistics for Nigerian data, ' +
        'the World Bank for comparable international series, the UN for projections, UNESCO and UNDP for education, UNAIDS for HIV, and the WHO for maternal mortality. ' +
        'Where two official sources disagree, for example the UN and World Bank population totals, the site says so on the page rather than hiding it. ' +
        'Derived figures, such as density and GDP per person, are labelled as derived. State populations are projections from the 2006 census base and are approximate.</p>' +
        '<h2>Sources</h2>' +
        '<div class="table-wrap"><table><thead><tr><th>Source</th><th>What it supplies</th></tr></thead><tbody>' +
        SOURCES.map(function (s) { return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.what) + '</td></tr>'; }).join("") +
        '</tbody></table></div>' +
        '<h2>About this site</h2>' +
        '<p>StatNaija is a static site: a handful of HTML, CSS and JavaScript files that run entirely in your browser with no network request and no tracking. ' +
        'Charts are drawn on canvas by the site’s own code. It was built in November 2026 for the make.fun national statistics site bounty. ' +
        'StatNaija is not affiliated with the National Bureau of Statistics or any government body.</p>';
    },
    mount: function () {},
  },
};
