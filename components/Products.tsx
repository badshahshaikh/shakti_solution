'use client';

import { useState } from 'react';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<'flooring' | 'blinds'>('flooring');

  const flooringProducts = [
    {
      name: 'Wooden Flooring',
      variants: ['Laminated', 'Solid Wood', 'Engineered Wood'],
      description: 'Premium wooden flooring solutions that bring warmth and elegance to any space.',
    },
    {
      name: 'Deck Flooring',
      variants: ['Outdoor Deck', 'Weather Resistant'],
      description: 'Durable deck flooring designed for outdoor spaces and high-traffic areas.',
    },
    {
      name: 'PVC Flooring',
      variants: ['Residential', 'Commercial'],
      description: 'Versatile and cost-effective PVC flooring for modern interiors.',
    },
    {
      name: 'Carpet Solutions',
      variants: ['Carpet Roll', 'Carpet Tile'],
      description: 'Comfortable and stylish carpet options for homes and offices.',
    },
    {
      name: 'Specialized Flooring',
      variants: ['Gym Flooring (Rubber)', 'Hospital Flooring', 'Yoga Room (4.5/6.5mm)', 'Artificial Turf', 'Multi-Sport Cross'],
      description: 'Purpose-built flooring solutions for specific environments and activities.',
    },
    {
      name: 'Wall-to-Wall Solutions',
      variants: ['Wall-to-Wall Flooring', 'Hospital Curtain'],
      description: 'Complete coverage solutions for seamless interiors.',
    },
    {
      name: 'Wall Treatments',
      variants: ['Glass Film', 'Wall Vinyl', 'Wallpaper'],
      description: 'Transform your walls with decorative films, vinyl, and designer wallpapers.',
    },
  ];

  const blindsProducts = [
    {
      name: 'Roller Blinds',
      variants: ['Dimout (Story)', 'Pleated', 'Sunscreen', 'Blackout', 'Foam Blackout', 'Painted Blind (Customise)'],
      description: 'Versatile roller blinds offering excellent light control and privacy.',
    },
    {
      name: 'Zebra Blinds',
      variants: ['Dimout', 'Blackout', 'Painted (Customise)'],
      description: 'Modern dual-layer blinds for flexible light filtering.',
    },
    {
      name: 'Wooden Blinds',
      variants: ['35mm Cord System/Chain', '50mm Cord/Chain System'],
      description: 'Classic wooden blinds that add natural warmth to your windows.',
    },
    {
      name: 'Monsoon Blinds',
      variants: ['Transparent', 'Opaque Dimout', 'Blackout'],
      description: 'Weather-resistant blinds perfect for balconies and outdoor spaces.',
    },
    {
      name: 'Honeycomb Blinds',
      variants: ['Dimout', 'Sheer', 'Blackout'],
      description: 'Energy-efficient cellular blinds with superior insulation.',
    },
    {
      name: 'Vertical Blinds',
      variants: ['Dimout', 'Blackout', 'Painted (Customise)'],
      description: 'Ideal for large windows and sliding doors with smooth operation.',
    },
    {
      name: 'Chick Blinds',
      variants: ['PVC Chick Blinds', 'Wooden Chick Blinds', 'Chain & Ramanpatti/Rollup'],
      description: 'Traditional and contemporary chick blinds for a natural aesthetic.',
    },
    {
      name: 'Roman Blinds',
      variants: ['Curtain', 'Manual Curtain Track', 'Motorised Curtain Track'],
      description: 'Elegant fabric blinds that fold into neat pleats when raised.',
    },
  ];

  return (
    <section id="products" className="py-20 md:py-32 bg-gradient-to-b from-white to-neutral-50">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              Our <span className="text-primary-600">Products</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto font-light">
              Comprehensive range of flooring and blinds solutions for residential and commercial spaces
            </p>
          </div>

          {/* Category Toggle */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-neutral-100 rounded-lg p-1.5 shadow-subtle">
              <button
                onClick={() => setActiveCategory('flooring')}
                className={`px-8 py-3 rounded-md font-semibold transition-all ${
                  activeCategory === 'flooring'
                    ? 'bg-white text-primary-700 shadow-medium'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
                aria-label="View flooring products"
              >
                Flooring Solutions
              </button>
              <button
                onClick={() => setActiveCategory('blinds')}
                className={`px-8 py-3 rounded-md font-semibold transition-all ${
                  activeCategory === 'blinds'
                    ? 'bg-white text-primary-700 shadow-medium'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
                aria-label="View blinds products"
              >
                Blinds Collection
              </button>
            </div>
          </div>

          {/* Products Grid - Flooring */}
          {activeCategory === 'flooring' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {flooringProducts.map((product, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-subtle hover:shadow-medium transition-all duration-300 border border-neutral-100"
                >
                  <h3 className="text-2xl font-semibold text-neutral-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-neutral-600 mb-4 leading-relaxed font-light">
                    {product.description}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-neutral-700 mb-2">Available Options:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant, vIndex) => (
                        <span
                          key={vIndex}
                          className="inline-block px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-md font-medium"
                        >
                          {variant}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Products Grid - Blinds */}
          {activeCategory === 'blinds' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
              {blindsProducts.map((product, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-subtle hover:shadow-medium transition-all duration-300 border border-neutral-100"
                >
                  <h3 className="text-2xl font-semibold text-neutral-900 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-neutral-600 mb-4 leading-relaxed font-light">
                    {product.description}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-neutral-700 mb-2">Available Options:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant, vIndex) => (
                        <span
                          key={vIndex}
                          className="inline-block px-3 py-1 bg-accent-50 text-accent-700 text-sm rounded-md font-medium"
                        >
                          {variant}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <p className="text-neutral-600 mb-6 text-lg">
              Need help choosing the right product for your space?
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-primary-600 text-white px-10 py-4 rounded-lg hover:bg-primary-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-medium"
              aria-label="Contact us for consultation"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
