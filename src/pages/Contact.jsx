import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

function Contact() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        e.target.reset();

        setTimeout(() => {
            setSent(false);
        }, 3000);
    };

    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-6xl px-6">

                <div className="grid gap-12 lg:grid-cols-2">

                    {/* Contact Info */}
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                            Contact
                        </p>

                        <h1 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
                            Let's get it fixed.
                        </h1>

                        <p className="mt-5 max-w-md text-lg text-slate-600">
                            Reach out and our team will get back to you quickly.
                            Fast support, reliable service, and expert appliance
                            repairs you can trust.
                        </p>

                        <div className="mt-10 space-y-6">

                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                    <Phone size={20} />
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-500">
                                        Phone
                                    </p>

                                    <a
                                        href="tel:+9779800000000"
                                        className="font-semibold text-slate-900 hover:text-brand-600"
                                    >
                                        +977 9800000000
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                    <Mail size={20} />
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-500">
                                        Email
                                    </p>

                                    <a
                                        href="mailto:support@reliablehome.com"
                                        className="font-semibold text-slate-900 hover:text-brand-600"
                                    >
                                        support@reliablehome.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                    <MapPin size={20} />
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-wider text-slate-500">
                                        Service Area
                                    </p>

                                    <p className="font-semibold text-slate-900">
                                        Kathmandu, Lalitpur & Bhaktapur
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
                        <h2 className="text-2xl font-bold text-slate-900">
                            Request a Callback
                        </h2>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-6 space-y-5"
                        >
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-brand-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-brand-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Appliance
                                </label>

                                <select
                                    required
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-brand-500 focus:outline-none"
                                >
                                    <option value="">
                                        Select Appliance
                                    </option>
                                    <option>Refrigerator</option>
                                    <option>Washing Machine</option>
                                    <option>Air Conditioner</option>
                                    <option>Microwave</option>
                                    <option>Television</option>
                                    <option>Water Heater</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Describe the Issue
                                </label>

                                <textarea
                                    rows="4"
                                    className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 focus:border-brand-500 focus:outline-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 font-semibold text-white transition hover:bg-slate-800"
                            >
                                <Send size={18} />
                                {sent
                                    ? "Request Sent!"
                                    : "Send Request"}
                            </button>

                            <p className="text-center text-xs text-slate-500">
                                We typically respond within 15 minutes during
                                business hours.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;

