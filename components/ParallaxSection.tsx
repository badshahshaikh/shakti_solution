'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function ParallaxSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isFixed, setIsFixed] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !containerRef.current) return;

      const section = sectionRef.current;
      const container = containerRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Define scroll zones
      const sectionTop = rect.top;
      const scrollDistance = windowHeight * 2; // Distance to scroll through both layers

      // Section becomes fixed when it reaches the top
      if (sectionTop <= 0 && !isComplete) {
        setIsFixed(true);

        // Calculate progress based on how far we've scrolled past the top
        const scrolledPast = Math.abs(sectionTop);
        const progress = Math.min(scrolledPast / scrollDistance, 1);
        setScrollProgress(progress);

        // Mark as complete when fully scrolled through
        if (progress >= 0.99) {
          setIsComplete(true);
          setIsFixed(false);
        }
      } else if (sectionTop > 0) {
        // Reset when scrolling back up
        setIsFixed(false);
        setIsComplete(false);
        setScrollProgress(0);
      }
    };

    // Use passive listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isComplete]);

  // Calculate opacity and position for each layer with improved control
  const getLayerStyle = (layerIndex: number) => {
    if (!isFixed && scrollProgress === 0) {
      // Before fixed state - only show base layer
      return {
        opacity: layerIndex === 0 ? 1 : 0,
        transform: 'translateY(0)',
      };
    }

    let opacity = 0;
    let translateY = 100;
    let scale = 0.95;

    if (layerIndex === 0) {
      // Base layer - always visible when fixed
      opacity = 1;
      translateY = 0;
      scale = 1;
    } else if (layerIndex === 1) {
      // First duplicate: appears from 0% to 50% scroll
      const progress = Math.min(scrollProgress * 2, 1);
      opacity = progress;
      translateY = (1 - progress) * 100;
      scale = 0.95 + (progress * 0.05);
    } else if (layerIndex === 2) {
      // Second duplicate: appears from 50% to 100% scroll
      const startPoint = 0.5;
      const progress = Math.max((scrollProgress - startPoint) * 2, 0);
      opacity = Math.min(progress, 1);
      translateY = (1 - progress) * 100;
      scale = 0.95 + (progress * 0.05);
    }

    return {
      opacity,
      transform: `translateY(${translateY}%) scale(${scale})`,
      transition: 'opacity 0.3s ease-out, transform 0.3s ease-out',
    };
  };

  const renderContent = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 h-full">
      {/* Left Column - Image */}
      <div className="relative h-64 lg:h-full bg-blue-200">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
          {/* Placeholder - Replace with your image */}
          <div className="text-white text-center p-8">
            <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            <p className="text-sm">Left Image</p>
          </div>
        </div>
      </div>

      {/* Center Column - Text Content */}
      <div className="relative bg-white flex items-center justify-center p-8 lg:p-12">
        <div className="max-w-xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Innovative <span className="text-blue-600">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Experience the power of modern technology with our cutting-edge parallax design.
            This dynamic section demonstrates our commitment to creating engaging,
            interactive experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-lg">
              Explore More
            </button>
            <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-all font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Right Column - Image */}
      <div className="relative h-64 lg:h-full bg-blue-300">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
          {/* Placeholder - Replace with your image */}
          <div className="text-white text-center p-8">
            <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            <p className="text-sm">Right Image</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="relative">
      {/* Scroll Container - Creates scroll distance */}
      <div
        ref={sectionRef}
        className="relative"
        style={{
          minHeight: isFixed ? '300vh' : '100vh',
          // Prevent subsequent sections from scrolling during parallax
          zIndex: isFixed ? 20 : 'auto',
        }}
      >
        {/* Fixed/Sticky Container */}
        <div
          ref={containerRef}
          className={`${isFixed ? 'fixed top-0 left-0 right-0' : 'relative'
            } w-full h-screen overflow-hidden`}
          style={{
            zIndex: isFixed ? 30 : 10,
            willChange: isFixed ? 'transform' : 'auto',
          }}
        >
          {/* Base Layer */}
          <div
            className="absolute inset-0"
            style={getLayerStyle(0)}
          >
            {renderContent()}
          </div>

          {/* First Duplicate Layer - Only render when in fixed state */}
          {(isFixed || scrollProgress > 0) && (
            <div
              className="absolute inset-0"
              style={getLayerStyle(1)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 h-full">
                {/* Left Column - Different shade */}
                <div className="relative h-64 lg:h-full bg-blue-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-blue-500 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                      </svg>
                      <p className="text-sm">Layer 1 - Left</p>
                    </div>
                  </div>
                </div>

                {/* Center Column - Different content */}
                <div className="relative bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-8 lg:p-12">
                  <div className="max-w-xl text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                      Advanced <span className="text-blue-600">Features</span>
                    </h2>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      Discover the next layer of innovation. Our parallax effect creates
                      depth and engagement, providing a unique browsing experience that
                      sets us apart.
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-left">
                      <div className="flex items-start">
                        <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-700">Responsive Design</span>
                      </div>
                      <div className="flex items-start">
                        <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-700">Smooth Animation</span>
                      </div>
                      <div className="flex items-start">
                        <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-700">Modern Stack</span>
                      </div>
                      <div className="flex items-start">
                        <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-700">Optimized Performance</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Different shade */}
                <div className="relative h-64 lg:h-full bg-blue-400">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                      </svg>
                      <p className="text-sm">Layer 1 - Right</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Second Duplicate Layer - Only render when scroll progress > 40% */}
          {(isFixed && scrollProgress > 0.4) && (
            <div
              className="absolute inset-0"
              style={getLayerStyle(2)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 h-full">
                {/* Left Column - Final shade */}
                <div className="relative h-64 lg:h-full bg-blue-400">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-blue-600 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                      </svg>
                      <p className="text-sm">Layer 2 - Left</p>
                    </div>
                  </div>
                </div>

                {/* Center Column - Final content */}
                <div className="relative bg-gradient-to-br from-blue-50 to-gray-50 flex items-center justify-center p-8 lg:p-12">
                  <div className="max-w-xl text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                      Your <span className="text-blue-600">Success Story</span>
                    </h2>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      Ready to transform your digital presence? Let&apos;s create something
                      amazing together. Our team is dedicated to bringing your vision to life
                      with cutting-edge technology and creative excellence.
                    </p>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                      <div className="flex items-center justify-center gap-8 mb-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600">500+</div>
                          <div className="text-sm text-gray-600">Projects</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600">98%</div>
                          <div className="text-sm text-gray-600">Satisfaction</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600">10+</div>
                          <div className="text-sm text-gray-600">Years</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Final shade */}
                <div className="relative h-64 lg:h-full bg-blue-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-blue-900 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                      </svg>
                      <p className="text-sm">Layer 2 - Right</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Progress Indicator (for development/debugging - optional) */}
          {isFixed && (
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm z-50">
              Progress: {Math.round(scrollProgress * 100)}% | Status: {isFixed ? 'Fixed' : 'Scrolling'}
            </div>
          )}
        </div>
      </div>

      {/* Overlay to prevent interaction with subsequent sections during parallax */}
      {isFixed && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            zIndex: 25,
            background: 'transparent',
          }}
        />
      )}
    </section>
  );
}
