import React from 'react';
import ExperienceCard from './ExperienceCard';


export default function ExperienceList({ list, onOpen }) {
if (!list || list.length === 0) return (
<div className="text-center text-slate-600 py-12">No experiences match your filters.</div>
);


return (
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
{list.map(e => (
<ExperienceCard key={e.id} exp={e} onOpen={onOpen} />
))}
</div>
);
}