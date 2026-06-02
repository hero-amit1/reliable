import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 mt-20">
            <div className="mx-auto max-w-6xl px-6 py-12">
                <div className="grid gap-10 md:grid-cols-4">

                    {/* Company */}
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            Reliable Home Appliances
                        </h2>

                        <p className="mt-4 text-sm text-slate-400 leading-6">
                            Professional home appliance repair and maintenance
                            services. Fast, reliable, and affordable solutions
                            delivered right to your doorstep.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Services
                        </h3>

                        <ul className="space-y-2 text-sm">
                            <li>Refrigerator Repair</li>
                            <li>Washing Machine Repair</li>
                            <li>Air Conditioner Service</li>
                            <li>Microwave Repair</li>
                            <li>Water Heater Repair</li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Quick Links
                        </h3>

                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    to="/"
                                    className="hover:text-white transition"
                                >
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/services"
                                    className="hover:text-white transition"
                                >
                                    Services
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/about"
                                    className="hover:text-white transition"
                                >
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/contact"
                                    className="hover:text-white transition"
                                >
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Contact
                        </h3>

                        <ul className="space-y-2 text-sm">
                            <li>📞 +977 9800000000</li>
                            <li>✉️ support@reliablehome.com</li>
                            <li>📍 Kathmandu, Nepal</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-800">
                <div className="mx-auto max-w-6xl px-6 py-4 flex flex-col gap-3 text-center md:flex-row md:justify-between md:text-left">
                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} Reliable Home Appliances.
                        All rights reserved.
                    </p>

                    <div className="flex justify-center gap-5 text-xs text-slate-500 md:justify-end">
                        <Link
                            to="/privacy-policy"
                            className="hover:text-white transition"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            to="/terms"
                            className="hover:text-white transition"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

