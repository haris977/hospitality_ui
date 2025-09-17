export function loadData() {
return fetch('/sample-data.json').then(r => r.json());
}


export function availableFilters(experiences) {
const types = new Set();
const years = new Set();
experiences.forEach(e => {
if (e.propertyType) types.add(e.propertyType);
if (e.year) years.add(e.year);
});
return { types: Array.from(types).sort(), years: Array.from(years).sort((a,b)=>b-a) };
}


export function filterExperiences(experiences, { type, year, search }) {
return experiences.filter(e => {
if (type && e.propertyType !== type) return false;
if (year && e.year !== Number(year)) return false;
if (search) {
const q = search.toLowerCase();
const hay = `${e.propertyName} ${e.summary} ${e.location}`.toLowerCase();
if (!hay.includes(q)) return false;
}
return true;
});
}