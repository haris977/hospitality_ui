import React from 'react';


export default function FiltersPanel({ filters, value, onChange, onReset }) {
return (
<div className="bg-white rounded-lg shadow-sm p-4 mb-6">
<div className="flex flex-col md:flex-row gap-3 md:items-center">
<select
value={value.type || ''}
onChange={e => onChange({ ...value, type: e.target.value || null })}
className="px-3 py-2 border rounded"
>
<option value="">All property types</option>
{filters.types.map(t => <option key={t} value={t}>{t}</option>)}
</select>


<select
value={value.year || ''}
onChange={e => onChange({ ...value, year: e.target.value || null })}
className="px-3 py-2 border rounded"
>
<option value="">All years</option>
{filters.years.map(y => <option key={y} value={y}>{y}</option>)}
</select>


<input
type="search"
placeholder="Search by name, location, summary..."
value={value.search || ''}
onChange={e=>onChange({...value, search: e.target.value})}
className="flex-1 px-3 py-2 border rounded"
/>


<div className="ml-auto">
<button className="px-4 py-2 bg-slate-800 text-white rounded" onClick={onReset}>Reset</button>
</div>
</div>
</div>
);
}