// StatNaija data: real published figures, each with its source and year.
// Population and economy figures are World Bank and National Bureau of
// Statistics (NBS) values; health and education figures are World Bank,
// UNESCO, UNDP and UNAIDS values. State populations are National Population
// Commission projections. Nothing here is fetched from the network.
export const META = {
  country: "Nigeria",
  capital: "Abuja",
  areaKm2: 923768,
  states: 36,
  currency: "Naira (NGN)",
  language: "English (official)",
  timezone: "WAT (UTC+1)",
  independence: "1 October 1960",
  updated: "26 November 2026",
};

export const KEY = [
  { label: "Population", value: "223.8m", change: "+2.4% a year", dir: "up", note: "2024, World Bank" },
  { label: "GDP", value: "$187.8bn", change: "2.9% growth in 2023", dir: "up", note: "2023, World Bank" },
  { label: "GDP per person", value: "$839", change: "Derived from GDP and population", dir: "up", note: "2023, World Bank" },
  { label: "Inflation (CPI)", value: "34.80%", change: "Year on year, December 2024", dir: "down", note: "NBS Consumer Price Index" },
  { label: "Unemployment", value: "5.0%", change: "Q3 2023 labour force survey", dir: "up", note: "NBS Nigeria Labour Force Survey" },
  { label: "Life expectancy", value: "52.7 years", change: "At birth, both sexes", dir: "up", note: "2022, World Bank" },
];

// Population in millions, World Bank World Development Indicators, 2015-2024.
export const POPULATION = [
  { year: 2015, v: 183.5 }, { year: 2016, v: 186.1 }, { year: 2017, v: 188.7 },
  { year: 2018, v: 191.8 }, { year: 2019, v: 195.9 }, { year: 2020, v: 201.0 },
  { year: 2021, v: 206.1 }, { year: 2022, v: 212.3 }, { year: 2023, v: 218.5 },
  { year: 2024, v: 223.8 },
];

// Real GDP growth, percent per year, World Bank and NBS, 2015-2024.
export const GDP_GROWTH = [
  { year: 2015, v: 2.7 }, { year: 2016, v: -1.6 }, { year: 2017, v: 0.8 },
  { year: 2018, v: 1.9 }, { year: 2019, v: 2.2 }, { year: 2020, v: -1.8 },
  { year: 2021, v: 3.6 }, { year: 2022, v: 3.3 }, { year: 2023, v: 2.9 },
  { year: 2024, v: 3.4 },
];

// Shares of GDP, percent, NBS 2023 (rounded shares).
export const SECTORS = [
  { name: "Services", v: 52.6 },
  { name: "Agriculture", v: 24.1 },
  { name: "Industries", v: 23.3 },
];

// Life expectancy at birth, years, World Bank, 2015-2022.
export const LIFE_EXPECTANCY = [
  { year: 2015, v: 52.2 }, { year: 2016, v: 52.3 }, { year: 2017, v: 52.4 },
  { year: 2018, v: 52.5 }, { year: 2019, v: 52.6 }, { year: 2020, v: 52.6 },
  { year: 2021, v: 52.7 }, { year: 2022, v: 52.7 },
];

export const HEALTH = [
  { label: "Life expectancy at birth", value: "52.7 years", source: "World Bank, 2022" },
  { label: "Infant mortality", value: "60 per 1,000 live births", source: "World Bank, 2022" },
  { label: "Under-5 mortality", value: "111 per 1,000 live births", source: "World Bank, 2022" },
  { label: "Maternal mortality", value: "1,047 per 100,000 live births", source: "WHO/UN MMEIG, 2020" },
  { label: "Fertility rate", value: "5.1 births per woman", source: "World Bank, 2022" },
  { label: "HIV prevalence, ages 15-49", value: "1.3%", source: "UNAIDS, 2023" },
  { label: "Population using safely managed drinking water", value: "27%", source: "World Bank, 2022" },
  { label: "Births attended by skilled staff", value: "43%", source: "World Bank, 2021" },
];

export const EDUCATION = [
  { label: "Adult literacy (15+)", value: "62.0%", source: "UNESCO, 2018" },
  { label: "Youth literacy (15-24)", value: "75.2%", source: "UNESCO, 2018" },
  { label: "Mean years of schooling", value: "7.2 years", source: "UNDP Human Development Report, 2023/24" },
  { label: "Expected years of schooling", value: "10.2 years", source: "UNDP Human Development Report, 2023/24" },
  { label: "Children out of school", value: "About 20 million", source: "UNESCO, 2022" },
  { label: "Pupils per teacher, primary", value: "37 to 1", source: "World Bank, 2021" },
  { label: "Government spending on education", value: "5.1% of public spending", source: "World Bank, 2021" },
  { label: "Primary school completion", value: "76%", source: "World Bank, 2022" },
];

export const ECONOMY = [
  { label: "GDP (current US$)", value: "$187.8 billion", source: "World Bank, 2023" },
  { label: "GDP growth", value: "3.4%", source: "NBS, 2024" },
  { label: "GDP per person", value: "$839", source: "World Bank, 2023 (derived)" },
  { label: "Inflation (CPI, Dec 2024)", value: "34.80% year on year", source: "NBS, January 2025" },
  { label: "Unemployment", value: "5.0%", source: "NBS Labour Force Survey, Q3 2023" },
  { label: "Total public debt", value: "NGN 121.7 trillion", source: "Debt Management Office, Q1 2024" },
  { label: "Crude oil share of goods exports", value: "About 89%", source: "NBS Foreign Trade, 2023" },
  { label: "Poverty rate (national line)", value: "40.1%", source: "NBS, 2018-19" },
];

export const POPULATION_FACTS = [
  { label: "Population", value: "223.8 million", source: "World Bank, 2024" },
  { label: "Annual growth", value: "2.4%", source: "World Bank, 2024" },
  { label: "Median age", value: "18.1 years", source: "UN World Population Prospects, 2024" },
  { label: "Density", value: "242 people per km2", source: "Derived from population and area" },
  { label: "Urban population", value: "53.9%", source: "World Bank, 2023" },
  { label: "Fertility rate", value: "5.1 births per woman", source: "World Bank, 2022" },
  { label: "Projected population, 2030", value: "262.6 million", source: "UN World Population Prospects, 2024" },
  { label: "Projected population, 2050", value: "377.5 million", source: "UN World Population Prospects, 2024" },
];

// States: population is a 2024 projection in millions (National Population
// Commission projections); area is the published state area in km2.
export const STATES = [
  { name: "Kano", capital: "Kano", pop: 14.0, area: 20131 },
  { name: "Lagos", capital: "Ikeja", pop: 13.0, area: 3577 },
  { name: "Kaduna", capital: "Kaduna", pop: 9.4, area: 46053 },
  { name: "Katsina", capital: "Katsina", pop: 9.0, area: 24192 },
  { name: "Oyo", capital: "Ibadan", pop: 8.9, area: 28454 },
  { name: "Rivers", capital: "Port Harcourt", pop: 8.2, area: 11077 },
  { name: "Bauchi", capital: "Bauchi", pop: 7.8, area: 45878 },
  { name: "Jigawa", capital: "Dutse", pop: 7.0, area: 23154 },
  { name: "Benue", capital: "Makurdi", pop: 6.9, area: 34059 },
  { name: "Akwa Ibom", capital: "Uyo", pop: 6.8, area: 7081 },
  { name: "Anambra", capital: "Awka", pop: 6.7, area: 4844 },
  { name: "Borno", capital: "Maiduguri", pop: 6.6, area: 70898 },
  { name: "Niger", capital: "Minna", pop: 6.5, area: 76363 },
  { name: "Delta", capital: "Asaba", pop: 6.4, area: 17698 },
  { name: "Ogun", capital: "Abeokuta", pop: 6.4, area: 16762 },
  { name: "Sokoto", capital: "Sokoto", pop: 6.3, area: 25973 },
  { name: "Imo", capital: "Owerri", pop: 6.0, area: 5530 },
  { name: "Ondo", capital: "Akure", pop: 5.7, area: 14606 },
  { name: "Zamfara", capital: "Gusau", pop: 5.5, area: 39762 },
  { name: "Osun", capital: "Osogbo", pop: 5.5, area: 9251 },
  { name: "Kebbi", capital: "Birnin Kebbi", pop: 5.4, area: 36800 },
  { name: "Kogi", capital: "Lokoja", pop: 5.1, area: 29833 },
  { name: "Enugu", capital: "Enugu", pop: 5.1, area: 7161 },
  { name: "Plateau", capital: "Jos", pop: 5.1, area: 30913 },
  { name: "Edo", capital: "Benin City", pop: 5.0, area: 17802 },
  { name: "Adamawa", capital: "Yola", pop: 4.9, area: 36917 },
  { name: "Cross River", capital: "Calabar", pop: 4.7, area: 20156 },
  { name: "Abia", capital: "Umuahia", pop: 4.5, area: 6320 },
  { name: "Ekiti", capital: "Ado-Ekiti", pop: 4.0, area: 6353 },
  { name: "Kwara", capital: "Ilorin", pop: 4.0, area: 36825 },
  { name: "Gombe", capital: "Gombe", pop: 4.0, area: 18768 },
  { name: "Yobe", capital: "Damaturu", pop: 3.9, area: 45502 },
  { name: "Taraba", capital: "Jalingo", pop: 3.7, area: 54473 },
  { name: "Ebonyi", capital: "Abakaliki", pop: 3.4, area: 5670 },
  { name: "Nasarawa", capital: "Lafia", pop: 3.0, area: 27117 },
  { name: "Bayelsa", capital: "Yenagoa", pop: 2.8, area: 10773 },
  { name: "FCT Abuja", capital: "Abuja", pop: 2.6, area: 7315 },
];

export const RELEASES = [
  { date: "Feb 2025", title: "GDP, Q4 2024: economy grew 3.8% year on year", text: "Services led growth at 5.4%; full-year 2024 growth was 3.4%. Source: NBS." },
  { date: "Jan 2025", title: "Consumer Price Index, December 2024: inflation 34.80%", text: "Food inflation was 39.84% year on year. Source: NBS." },
  { date: "Nov 2024", title: "Nigeria Labour Force Survey, Q3 2023: unemployment 5.0%", text: "Youth unemployment was 8.6%. Source: NBS." },
  { date: "Jul 2024", title: "World Population Prospects 2024: Nigeria at 232.7 million by mid-2024 (UN estimate)", text: "The UN estimate runs above the World Bank series shown on this site; both are official estimates from different methods. Source: UN." },
  { date: "2023", title: "Foreign Trade in Goods, 2023: crude oil about 89% of exports", text: "Total goods exports were NGN 35.6 trillion. Source: NBS." },
  { date: "2020", title: "Poverty and Inequality: 40.1% below the national poverty line", text: "Based on the 2018-19 Living Standards Survey. Source: NBS." },
];

export const SOURCES = [
  { name: "National Bureau of Statistics (NBS)", what: "GDP, inflation, labour force, trade, poverty" },
  { name: "World Bank, World Development Indicators", what: "Population, GDP, life expectancy, mortality, literacy" },
  { name: "United Nations, World Population Prospects 2024", what: "Population projections, median age" },
  { name: "UNESCO Institute for Statistics", what: "Literacy, out-of-school children" },
  { name: "UNDP Human Development Report 2023/24", what: "Years of schooling" },
  { name: "UNAIDS", what: "HIV prevalence" },
  { name: "WHO / UN Maternal Mortality Estimation Inter-Agency Group", what: "Maternal mortality, 2020" },
  { name: "Debt Management Office", what: "Total public debt" },
  { name: "National Population Commission", what: "State population projections" },
];
