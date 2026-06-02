import React from 'react';
import {
    Refrigerator,
    WashingMachine,
    AirVent,
    Microwave,
    Tv,
    Fan,
    Flame,
    Droplets,
    Zap,
    Phone,
} from 'lucide-react';

function Services() {
    const services = [
        {
            icon: Refrigerator,
            name: 'Refrigerator Repair',
            price: 'Starting from Rs. 600',
            issues: [
                'No Cooling',
                'Water Leakage',
                'Compressor Issues',
                'Strange Noise',
            ],
        },
        {
            icon: WashingMachine,
            name: 'Washing Machine Repair',
            price: 'Starting from Rs. 700',
            issues: [
                'Not Spinning',
                'Drainage Problems',
                'Drum Noise',
                'Door Lock Issues',
            ],
        },
        {
            icon: AirVent,
            name: 'AC & Heater Service',
            price: 'Starting from Rs. 900',
            issues: [
                'No Cooling',
                'Gas Refill',
                'Installation',
                'Maintenance',
            ],
        },
        {
            icon: Microwave,
            name: 'Microwave Repair',
            price: 'Starting from Rs. 500',
            issues: [
                'Not Heating',
                'Display Issues',
                'Sparking',
                'Button Problems',
            ],
        },
        {
            icon: Tv,
            name: 'LED / Smart TV Repair',
            price: 'Starting from Rs. 650',
            issues: [
                'No Display',
                'Sound Problems',
                'Remote Issues',
                'Screen Lines',
            ],
        },
        {
            icon: Fan,
            name: 'Fan & Cooler Repair',
            price: 'Starting from Rs. 400',
            issues: [
                'Motor Repair',
                'Low Speed',
                'Capacitor Issues',
                'Noise Problems',
            ],
        },
        {
            icon: Flame,
            name: 'Gas Stove & Chimney',
            price: 'Starting from Rs. 500',
            issues: [
                'Igniter Problems',
                'Burner Cleaning',
                'Filter Change',
                'Low Suction',
            ],
        },
        {
            icon: Droplets,
            name: 'Water Heater Repair',
            price: 'Starting from Rs. 600',
            issues: [
                'No Hot Water',
                'Leakage',
                'Thermostat Issues',
                'Installation',
            ],
        },
        {
            icon: Zap,
            name: 'UPS & Inverter Repair',
            price: 'Starting from Rs. 550',
            issues: [
                'Battery Problems',
                'No Backup',
                'Beeping Sounds',
                'Wiring Issues',
            ],
        },
    ];

    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-6xl px-6">

                {/* Heading */}
                <div className="max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                        Services
                    </p>

                    <h1 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
                        Every appliance, expertly repaired.
                    </h1>

                    <p className="mt-5 text-lg text-slate-600">
                        We provide reliable repair and maintenance services for
                        all major household appliances. Fast response,
                        transparent pricing, and experienced technicians.
                    </p>
                </div>

                {/* Service Cards */}
                <div className="mt-14 grid gap-6 md:grid-cols-2">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={index}
                                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white">
                                        <Icon size={28} />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-semibold text-slate-900">
                                            {service.name}
                                        </h2>

                                        <p className="mt-1 text-sm font-medium text-brand-600">
                                            {service.price}
                                        </p>
                                    </div>
                                </div>

                                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {service.issues.map((issue) => (
                                        <li
                                            key={issue}
                                            className="flex items-center gap-2 text-sm text-slate-600"
                                        >
                                            <span className="h-2 w-2 rounded-full bg-brand-600"></span>
                                            {issue}
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="tel:+9779800000000"
                                    className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700"
                                >
                                    <Phone size={16} />
                                    Book This Service
                                </a>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="mt-20 rounded-[2rem] bg-slate-900 p-10 text-center text-white">
                    <h2 className="text-3xl font-bold">
                        Can't find your appliance?
                    </h2>

                    <p className="mt-4 text-slate-300">
                        Give us a call. Our technicians repair many additional
                        appliance brands and models not listed here.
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

export default Services;

