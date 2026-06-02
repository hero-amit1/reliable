import React from 'react';

function About() {
    const stats = [
        { number: '10K+', label: 'Homes Served' },
        { number: '200+', label: 'Verified Technicians' },
        { number: '4.9★', label: 'Average Rating' },
    ];

    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-6xl px-6">

                <div className="max-w-4xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
                        About Us
                    </p>

                    <h1 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
                        Home appliance repairs,
                        made simple and reliable.
                    </h1>

                    <div className="mt-8 space-y-6 text-lg leading-relaxed text-slate-600">
                        <p>
                            Reliable Home Appliances was founded with a simple
                            goal — finding trustworthy appliance repair services
                            should never be difficult. Too often, homeowners
                            struggle with inconsistent pricing, unreliable
                            technicians, and poor after-service support.
                        </p>

                        <p>
                            We built our service around transparency, quality,
                            and customer satisfaction. Every technician is
                            carefully vetted, professionally trained, and
                            committed to delivering high-quality repairs with
                            clear communication from start to finish.
                        </p>

                        <p>
                            Today, we proudly serve thousands of households with
                            fast response times, expert repairs, and dependable
                            support for all major home appliances.
                        </p>
                    </div>
                </div>

                {/* Stats */}
                <div className="mt-16 grid gap-6 sm:grid-cols-3">
                    {stats.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md"
                        >
                            <h3 className="text-4xl font-bold text-brand-600">
                                {item.number}
                            </h3>

                            <p className="mt-2 text-slate-600">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Mission Section */}
                <div className="mt-20 rounded-[2rem] bg-slate-50 p-10 md:p-14">
                    <div className="grid gap-10 md:grid-cols-2 md:items-center">

                        <div>
                            <h2 className="text-3xl font-bold text-slate-900">
                                Our Mission
                            </h2>

                            <p className="mt-4 text-slate-600 leading-relaxed">
                                To provide fast, affordable, and reliable home
                                appliance repair services that customers can
                                trust. We believe every household deserves
                                expert support when essential appliances break
                                down.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
                            <ul className="space-y-4 text-slate-700">
                                <li>✓ Verified and experienced technicians</li>
                                <li>✓ Transparent pricing with no hidden costs</li>
                                <li>✓ Genuine replacement parts</li>
                                <li>✓ Service warranty on repairs</li>
                                <li>✓ Fast response and doorstep support</li>
                            </ul>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

export default About;

