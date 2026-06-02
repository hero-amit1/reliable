
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Wrench, Menu, X } from 'lucide-react';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { to: '/', label: 'Home' },
        { to: '/services', label: 'Services' },
        { to: '/how-it-works', label: 'How it Works' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-lg">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md">
                        <Wrench size={18} />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold text-slate-900">
                            Reliable
                            <span className="text-brand-600">Home</span>
                        </h1>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {links.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="text-slate-600 transition hover:text-slate-900"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => setMenuOpen((current) => !current)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 md:hidden"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                    {/* CTA Button */}
                    <a
                        href="tel:+9779800000000"
                        className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                        <Phone size={16} />
                        Book Now
                    </a>
                </div>
            </div>

            {menuOpen && (
                <div className="border-t border-slate-200 bg-white md:hidden">
                    <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 pb-4 pt-3">
                        {links.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-2xl px-4 py-3 text-slate-700 transition hover:bg-slate-50"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}

export default Navbar;

