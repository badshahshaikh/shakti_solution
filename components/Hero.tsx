'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="https://cdn-ilefgok.nitrocdn.com/LlvKFWtSmOYMmBPRlNZpkGPnZioQodmJ/assets/images/optimized/rev-3acfb80/www.ad-blinds.com/wp-content/themes/adorn_blindsand_shades/assets/images/home_banner.jpg"
            alt="Saktis Solutions Background" 
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Gradient Overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50"></div>
      </div>

      {/* Navigation Header - Integrated into Hero */}
      <header className="relative z-50">
        <nav className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Logo - Replace with your actual logo */}
            <div className="flex items-center">
              {/* Placeholder for logo - Add your logo image here */}
              {/* <Image
                src="/logo.png"
                alt="Shakti Solution Logo"
                width={150}
                height={50}
                priority
                className="h-auto w-auto max-h-12"
              /> */}
              <div className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                Shakti Solution
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-blue-300 transition-colors font-medium text-lg drop-shadow-md"
                aria-label="Navigate to Home section"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-white hover:text-blue-300 transition-colors font-medium text-lg drop-shadow-md"
                aria-label="Navigate to About section"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-white hover:text-blue-300 transition-colors font-medium text-lg drop-shadow-md"
                aria-label="Navigate to Services section"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-white text-blue-600 px-6 py-2.5 rounded-lg hover:bg-blue-50 transition-all font-semibold shadow-lg transform hover:scale-105"
                aria-label="Navigate to Contact section"
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <svg
                className="w-7 h-7 drop-shadow-md"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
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

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-6 pb-4 bg-black/60 backdrop-blur-md rounded-lg">
              <div className="flex flex-col space-y-4 p-4">
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-white hover:text-blue-300 transition-colors font-medium text-lg text-left"
                  aria-label="Navigate to Home section"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-white hover:text-blue-300 transition-colors font-medium text-lg text-left"
                  aria-label="Navigate to About section"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-white hover:text-blue-300 transition-colors font-medium text-lg text-left"
                  aria-label="Navigate to Services section"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-all font-semibold text-center shadow-lg"
                  aria-label="Navigate to Contact section"
                >
                  Contact
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Content - Centered */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-12 md:py-0">
          <div className="max-w-4xl mx-auto text-center">
            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-2xl leading-tight">
              Welcome to{' '}
              <span className="text-blue-300">Shakti Solution</span>
            </h1>
            
            {/* Subheadline */}
            <h2 className="text-xl md:text-2xl lg:text-3xl text-blue-100 mb-6 font-semibold drop-shadow-lg">
              Premium Blinds, Wallpapers & Carpets in Mumbai
            </h2>
            
            {/* Description */}
            <p className="text-base md:text-lg lg:text-xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto drop-shadow-md">
              Transform your spaces with our exquisite collection of window blinds, designer wallpapers, 
              and luxury carpets. Based in Kandivali West, Mumbai, we bring elegance and style to 
              homes and offices across Maharashtra.
            </p>
            
            {/* Call-to-Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('about')}
                className="bg-white text-blue-600 px-10 py-4 rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 font-bold text-lg shadow-2xl w-full sm:w-auto"
                aria-label="Learn more about Shakti Solution"
              >
                View Products
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 text-white px-10 py-4 rounded-lg border-2 border-white hover:bg-blue-700 transition-all transform hover:scale-105 font-bold text-lg shadow-2xl w-full sm:w-auto"
                aria-label="Contact Shakti Solution"
              >
                Get Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-10 pb-8 flex justify-center">
        <button
          onClick={() => scrollToSection('about')}
          className="animate-bounce text-white/80 hover:text-white transition-colors"
          aria-label="Scroll down to next section"
        >
          <svg
            className="w-8 h-8 drop-shadow-lg"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </button>
      </div>
    </section>
  );
}
