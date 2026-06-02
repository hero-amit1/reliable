import React from 'react';
import {
    Refrigerator,
    WashingMachine,
    AirVent,
    Microwave,
    Tv,
    Fan,
    ShieldCheck,
    Clock,
    BadgeCheck,
    Phone,
    ArrowRight,
    Star,
    MapPin,
    Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';

function Home() {
    const services = [
        { icon: Refrigerator, name: 'Refrigerator Repair' },
        { icon: WashingMachine, name: 'Washing Machine Repair' },
        { icon: AirVent, name: 'AC & Heater Service' },
        { icon: Microwave, name: 'Microwave Repair' },
        { icon: Tv, name: 'LED TV Repair' },
        { icon: Fan, name: 'Fan & Cooler Repair' },
    ];

    const reviews = [
        {
            name: 'Sita Sharma',
            area: 'Lalitpur',
            text: 'Booked in the morning and my refrigerator was fixed the same day.',
        },
        {
            name: 'Rajan KC',
            area: 'Kathmandu',
            text: 'Professional technician and transparent pricing. Highly recommended.',
        },
        {
            name: 'Anita Gurung',
            area: 'Bhaktapur',
            text: 'Fast AC repair service with excellent customer support.',
        },
    ];

    return (
        <div>

            {/* Hero */}
            <section className="bg-slate-50 py-20 animate-fade-in-up">
                <div className="mx-auto max-w-6xl px-6">
                    <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

                        <div className="space-y-8 animate-fade-in-up">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm">
                                <BadgeCheck size={16} className="text-brand-600" />
                                Trusted by 10,000+ Homes
                            </span>

                            <h1 className="mt-6 text-5xl font-bold leading-tight text-slate-900">
                                Reliable Appliance Repair
                                <span className="block text-brand-600">
                                    At Your Doorstep
                                </span>
                            </h1>

                            <p className="mt-6 text-lg text-slate-600">
                                Fast and affordable repair services for
                                refrigerators, washing machines, air
                                conditioners, microwaves, televisions,
                                and more.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <a
                                    href="tel:+9779800000000"
                                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white"
                                >
                                    <Phone size={18} />
                                    Book a Technician
                                </a>

                                <Link
                                    to="/services"
                                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900"
                                >
                                    Our Services
                                    <ArrowRight size={18} />
                                </Link>
                            </div>

                            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 max-w-md">
                                <div>
                                    <h3 className="text-2xl font-bold">10K+</h3>
                                    <p className="text-sm text-slate-500">
                                        Repairs Done
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">4.9★</h3>
                                    <p className="text-sm text-slate-500">
                                        Rating
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">30 Days</h3>
                                    <p className="text-sm text-slate-500">
                                        Warranty
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex items-center justify-center animate-fade-in-up">
                            <img
                                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200"
                                alt="Appliance Repair"
                                className="rounded-3xl shadow-xl"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <h2 className="text-center text-4xl font-bold text-slate-900">
                        Popular Repair Services
                    </h2>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <div
                                    key={index}
                                    className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-lg transition"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white">
                                        <Icon size={28} />
                                    </div>

                                    <h3 className="mt-5 text-xl font-semibold">
                                        {service.name}
                                    </h3>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why Us */}
            <section className="bg-slate-50 py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <h2 className="text-center text-4xl font-bold">
                        Why Choose Us?
                    </h2>

                    <div className="mt-12 grid gap-6 md:grid-cols-4">
                        {[
                            {
                                icon: ShieldCheck,
                                title: 'Verified Technicians',
                            },
                            {
                                icon: BadgeCheck,
                                title: 'Transparent Pricing',
                            },
                            {
                                icon: Clock,
                                title: 'Same Day Service',
                            },
                            {
                                icon: Wrench,
                                title: '30 Day Warranty',
                            },
                        ].map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className="rounded-3xl bg-white p-6 text-center shadow-sm"
                                >
                                    <Icon
                                        size={30}
                                        className="mx-auto text-brand-600"
                                    />
                                    <h3 className="mt-4 font-semibold">
                                        {item.title}
                                    </h3>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Reviews */}
            <section className="py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <h2 className="text-center text-4xl font-bold">
                        Customer Reviews
                    </h2>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
                            >
                                <div className="flex gap-1 text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>

                                <p className="mt-4 text-slate-600">
                                    "{review.text}"
                                </p>

                                <div className="mt-5">
                                    <h4 className="font-semibold">
                                        {review.name}
                                    </h4>

                                    <p className="flex items-center gap-1 text-sm text-slate-500">
                                        <MapPin size={14} />
                                        {review.area}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Home;

