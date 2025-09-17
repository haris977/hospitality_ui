import React from 'react';
export default function Header({ title, subtitle }) {
return (
<div className="mb-6">
<h1 className="text-3xl md:text-4xl font-semibold">{title}</h1>
{subtitle && <p className="text-slate-600 mt-1">{subtitle}</p>}
</div>
);
}