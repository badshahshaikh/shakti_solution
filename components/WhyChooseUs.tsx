'use client';

import { useEffect, useRef, useState } from 'react';

export default function WhyChooseUs() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const features = [
        {
            icon: (
                <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
            ),
            title: 'Premium Quality',
            description: 'Only the finest materials from trusted manufacturers. Every product meets our strict quality standards.',
            stat: '100%',
            statLabel: 'Quality Assured',
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Years of Experience',
            description: 'Decades of combined expertise in flooring and blinds installation across Mumbai.',
            stat: '15+',
            statLabel: 'Years Serving',
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            title: 'Expert Team',
            description: 'Skilled professionals who treat every project with care and precision.',
            stat: '50+',
            statLabel: 'Expert Installers',
        },
        {
            icon: (
                <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
            ),
            title: 'Customer Satisfaction',
            description: 'Your happiness is our priority. We don\'t rest until you\'re completely satisfied.',
            stat: '1000+',
            statLabel: 'Happy Customers',
        },
    ];

    return (
        <section ref={sectionRef} className="py-20 md:py-32 bg-gradient-to-br from-neutral-50 to-white relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full filter blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-100 rounded-full filter blur-3xl opacity-20"></div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                            Why Choose <span className="text-primary-600">Shakti Solution</span>
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto font-light">
                            We combine quality products, expert installation, and exceptional service to deliver results that exceed expectations.
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className={`bg-white p-8 rounded-2xl shadow-subtle hover:shadow-large transition-all duration-500 border border-neutral-100 group ${isVisible ? 'animate-fade-in' : 'opacity-0'
                                    }`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {/* Icon */}
                                <div className="text-primary-600 mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold text-neutral-900 mb-3">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-neutral-600 mb-6 font-light leading-relaxed">
                                    {feature.description}
                                </p>

                                {/* Stat */}
                                <div className="pt-6 border-t border-neutral-100">
                                    <div className="text-3xl font-bold text-primary-600 mb-1">
                                        {feature.stat}
                                    </div>
                                    <div className="text-sm text-neutral-500 font-medium">
                                        {feature.statLabel}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Trust Badges */}
                    <div className="mt-16 pt-16 border-t border-neutral-200">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold text-primary-600 mb-2">5000+</div>
                                <div className="text-neutral-600 font-light">Installations</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
                                <div className="text-neutral-600 font-light">Satisfaction</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
                                <div className="text-neutral-600 font-light">Support</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-primary-600 mb-2">2 Year</div>
                                <div className="text-neutral-600 font-light">Warranty</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
