import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="bg-slate-50 py-16">
            <div className="mx-auto max-w-3xl px-6 text-center">
                <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Page not found</p>
                <h1 className="mt-4 text-5xl font-semibold text-slate-900">404</h1>
                <p className="mt-4 text-slate-600">The page you’re looking for does not exist. Return to the home page or choose a different section.</p>
                <Link to="/" className="mt-8 inline-flex rounded-full bg-brand-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-200/50 transition hover:bg-brand-600">Go home</Link>
            </div>
        </section>
    );
}

export default NotFound;
