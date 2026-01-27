'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Modern living room with premium flooring and blinds"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 via-neutral-900/60 to-transparent"></div>
      </div>

      {/* Navigation */}
      <nav
        className={`relative z-20 transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-medium'
            : 'bg-transparent'
          }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <h1
                className={`text-2xl md:text-3xl font-bold transition-colors ${isScrolled ? 'text-primary-600' : 'text-white'
                  }`}
              >
                Shakti Solution
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'about', 'products', 'services', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-all hover:scale-105 ${isScrolled
                      ? 'text-neutral-700 hover:text-primary-600'
                      : 'text-white hover:text-primary-300'
                    }`}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all hover:scale-105 ${isScrolled
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-white text-primary-600 hover:bg-primary-50'
                  }`}
              >
                Get Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled
                  ? 'text-neutral-700 hover:bg-neutral-100'
                  : 'text-white hover:bg-white/10'
                }`}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 bg-white rounded-b-xl shadow-large">
              <div className="flex flex-col space-y-3">
                {['home', 'about', 'products', 'services', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="capitalize px-4 py-2 text-left text-neutral-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection('contact')}
                  className="mx-4 px-6 py-2.5 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Get Quote
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-4 md:px-6 py-20 md:py-32">
          <div className="max-w-3xl">
            {/* Animated Headline */}
            <div className="mb-6 overflow-hidden">
              <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight animate-fade-in">
                Premium Flooring
                <br />
                <span className="text-primary-300">& Blinds</span>
              </h2>
            </div>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-white/90 mb-8 font-light leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Transform your space with expert installation and quality products.
              Serving Mumbai with excellence since years.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 mb-10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20">
                ✓ 1000+ Happy Customers
              </div>
              <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20">
                ✓ Expert Installation
              </div>
              <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20">
                ✓ Premium Quality
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <button
                onClick={() => scrollToSection('products')}
                className="px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold text-lg hover:bg-primary-700 transition-all hover:scale-105 shadow-large"
              >
                View Products
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg font-semibold text-lg hover:bg-white/20 transition-all hover:scale-105 border-2 border-white/30"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 pb-8 flex justify-center animate-bounce">
        <button
          onClick={() => scrollToSection('about')}
          className="text-white/70 hover:text-white transition-colors"
          aria-label="Scroll down"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
}
