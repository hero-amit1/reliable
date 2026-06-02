import React from 'react';
import {
    PhoneCall,
    CalendarCheck,
    Wrench,
    ShieldCheck,
} from 'lucide-react';

function HowItWorks() {
    const steps = [
        {
            icon: PhoneCall,
            title: '1. Book a Service',
            description:
                'Tell us about your appliance and the issue you are facing through our contact form or phone support.',
        },
        {
            icon: CalendarCheck,
            title: '2. Schedule a Visit',
            description:
                'Choose a convenient date and time. Same-day service may be available depending on your location.',
        },
        {
            icon: Wrench,
            title: '3. Expert Repair',
            description:
                'A verified technician arrives at your doorstep, diagnoses the problem, and performs the repair efficiently.',
        },
        {
            icon: ShieldCheck,
            title: '4. Warranty & Support',
            description:
                'Pay after the work is completed and enjoy warranty-backed repairs with ongoing customer support.',
        },
    ];

    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-6xl px-6">

                {/* Heading */}
                <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                        How It Works
                    </p>

                    <h1 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
                        A repair process built around your time.
                    </h1>

                    <p className="mt-5 text-lg text-slate-600">
                        Booking a repair should be simple. Our streamlined
                        process helps you get expert assistance quickly,
                        transparently, and without hassle.
                    </p>
                </div>

                {/* Steps */}
                <div className="mt-14 grid gap-6">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={index}
                                className="flex gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md"
                            >
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
                                    <Icon size={28} />
                                </div>

                                <div>
                                    <h2 className="text-2xl font-semibold text-slate-900">
                                        {step.title}
                                    </h2>

                                    <p className="mt-3 text-slate-600 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 rounded-[2rem] bg-slate-900 p-10 text-center text-white">
                    <h2 className="text-3xl font-bold">
                        Need a repair today?
                    </h2>

                    <p className="mt-4 text-slate-300">
                        Contact our team now and schedule a technician visit in
                        just a few minutes.
                    </p>

                    <a
                        href="tel:+9779800000000"
                        className="mt-6 inline-flex items-center rounded-full bg-white px-6 py-3 font-semibold text-slate-900 transition hover:opacity-90"
                    >
                        Call Now
                    </a>
                </div>

            </div>
        </section>
    );
}

export default HowItWorks;


