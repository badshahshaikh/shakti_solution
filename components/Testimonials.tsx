'use client';

import { useState } from 'react';

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = [
        {
            name: 'Rajesh Kumar',
            role: 'Homeowner, Kandivali',
            project: 'Wooden Flooring Installation',
            rating: 5,
            text: 'Exceptional service from start to finish. The team was professional, punctual, and the wooden flooring they installed looks absolutely stunning. Highly recommend Shakti Solution!',
            image: '👤',
        },
        {
            name: 'Priya Sharma',
            role: 'Interior Designer',
            project: 'Roller Blinds for Office',
            rating: 5,
            text: 'I&apos;ve worked with many vendors, but Shakti Solution stands out for their quality and attention to detail. The roller blinds they supplied and installed for my client&apos;s office are perfect.',
            image: '👤',
        },
        {
            name: 'Amit Patel',
            role: 'Business Owner, Borivali',
            project: 'PVC Flooring for Retail Store',
            rating: 5,
            text: 'The PVC flooring installation was completed on time and within budget. The quality is excellent and has held up perfectly even with heavy foot traffic. Great value for money!',
            image: '👤',
        },
        {
            name: 'Sneha Desai',
            role: 'Homeowner, Malad',
            project: 'Zebra Blinds Installation',
            rating: 5,
            text: 'Beautiful zebra blinds that transformed our living room. The consultation was helpful, and the installation team was very careful with our furniture. Very satisfied with the results!',
            image: '👤',
        },
    ];

    const nextTestimonial = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-20 md:py-32 bg-gradient-to-br from-primary-50 to-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                            What Our <span className="text-primary-600">Customers Say</span>
                        </h2>
                        <p className="text-xl text-neutral-600 max-w-2xl mx-auto font-light">
                            Don&apos;t just take our word for it. Here&apos;s what our satisfied customers have to say about their experience.
                        </p>
                    </div>

                    {/* Testimonial Carousel */}
                    <div className="relative">
                        <div className="bg-white rounded-2xl shadow-large p-8 md:p-12">
                            {/* Stars */}
                            <div className="flex justify-center mb-6">
                                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-6 h-6 text-yellow-400 fill-current"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote className="text-center mb-8">
                                <p className="text-xl md:text-2xl text-neutral-700 font-light leading-relaxed italic">
                                    &quot;{testimonials[activeIndex].text}&quot;
                                </p>
                            </blockquote>

                            {/* Author */}
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-3xl mb-4">
                                    {testimonials[activeIndex].image}
                                </div>
                                <div className="text-center">
                                    <div className="font-bold text-neutral-900 text-lg">
                                        {testimonials[activeIndex].name}
                                    </div>
                                    <div className="text-neutral-600 text-sm">
                                        {testimonials[activeIndex].role}
                                    </div>
                                    <div className="text-primary-600 text-sm font-medium mt-1">
                                        {testimonials[activeIndex].project}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            onClick={prevTestimonial}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-white rounded-full shadow-large flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-all"
                            aria-label="Previous testimonial"
                        >
                            <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextTestimonial}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-white rounded-full shadow-large flex items-center justify-center text-primary-600 hover:bg-primary-600 hover:text-white transition-all"
                            aria-label="Next testimonial"
                        >
                            <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all ${index === activeIndex
                                    ? 'bg-primary-600 w-8'
                                    : 'bg-neutral-300 hover:bg-neutral-400'
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-3xl font-bold text-primary-600 mb-2">4.9/5</div>
                            <div className="text-neutral-600 text-sm font-light">Average Rating</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
                            <div className="text-neutral-600 text-sm font-light">Happy Customers</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-primary-600 mb-2">5000+</div>
                            <div className="text-neutral-600 text-sm font-light">Projects Completed</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
                            <div className="text-neutral-600 text-sm font-light">Repeat Customers</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
