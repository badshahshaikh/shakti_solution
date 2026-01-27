'use client';

import Image from 'next/image';

export default function Process() {
    const steps = [
        {
            number: '01',
            title: 'Free Consultation',
            description: 'We visit your space, understand your needs, and provide expert recommendations tailored to your style and budget.',
            image: '/showroom.png',
            icon: (
                <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            ),
        },
        {
            number: '02',
            title: 'Product Selection',
            description: 'Browse our extensive collection of flooring and blinds. We help you choose the perfect products for your space.',
            image: '/wooden-flooring.png',
            icon: (
                <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            ),
        },
        {
            number: '03',
            title: 'Professional Installation',
            description: 'Our expert team installs your products with precision and care, ensuring perfect results and minimal disruption.',
            image: '/installation.png',
            icon: (
                <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
        },
        {
            number: '04',
            title: 'Ongoing Support',
            description: 'We provide maintenance guidance and are always available for any questions or concerns after installation.',
            image: '/roller-blinds.png',
            icon: (
                <svg className="w-8 h-8" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
            ),
        },
    ];

    return (
        <section className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                            How It <span className="text-primary-600">Works</span>
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto font-light">
                            From consultation to installation, we make the entire process smooth and hassle-free.
                        </p>
                    </div>

                    {/* Steps */}
                    <div className="space-y-24">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    } gap-12 items-center`}
                            >
                                {/* Image */}
                                <div className="w-full md:w-1/2">
                                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-large group">
                                        <Image
                                            src={step.image}
                                            alt={step.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        {/* Number Overlay */}
                                        <div className="absolute top-6 left-6 w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-large">
                                            {step.number}
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="w-full md:w-1/2">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="text-primary-600">
                                            {step.icon}
                                        </div>
                                        <h3 className="text-3xl font-bold text-neutral-900">
                                            {step.title}
                                        </h3>
                                    </div>
                                    <p className="text-lg text-neutral-600 leading-relaxed font-light">
                                        {step.description}
                                    </p>

                                    {/* Progress Line (except for last item) */}
                                    {index < steps.length - 1 && (
                                        <div className="mt-12 md:hidden">
                                            <div className="w-1 h-16 bg-gradient-to-b from-primary-600 to-primary-300 mx-auto"></div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-20 text-center">
                        <div className="inline-block bg-gradient-to-r from-primary-600 to-primary-700 p-12 rounded-2xl shadow-large">
                            <h3 className="text-3xl font-bold text-white mb-4">
                                Ready to Get Started?
                            </h3>
                            <p className="text-white/90 mb-8 text-lg font-light">
                                Schedule your free consultation today and transform your space.
                            </p>
                            <button
                                onClick={() => {
                                    const element = document.getElementById('contact');
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold text-lg hover:bg-neutral-50 transition-all hover:scale-105 shadow-medium"
                            >
                                Book Free Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
