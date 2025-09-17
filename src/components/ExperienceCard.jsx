import React from 'react';


export default function ExperienceCard({ exp, onOpen }) {
return (
<article className="bg-white rounded-lg shadow p-4 flex flex-col">
<div className="flex items-start justify-between">
<div>
<h3 className="text-xl font-medium">{exp.propertyName}</h3>
<div className="text-sm text-slate-600">{exp.propertyType} · {exp.location} · {exp.year}</div>
</div>
<div>
<button onClick={()=>onOpen(exp)} className="text-sm px-3 py-1 border rounded">View</button>
</div>
</div>


<p className="mt-3 text-slate-700 flex-1">{exp.summary || '—'}</p>


<div className="mt-4 text-sm text-slate-500">
Projects: {exp.projects?.length ?? 0}
</div>
</article>
);
}