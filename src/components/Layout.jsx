import React from 'react';
export default function Layout({ children }) {
return (
<div className="min-h-screen flex flex-col">
<main className="container mx-auto px-4 py-8 w-full">{children}</main>
<footer className="text-center text-sm py-6">Built for assignment — Hospitality Experience Explorer</footer>
</div>
);
}