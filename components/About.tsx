'use client';

import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              About <span className="text-primary-600">Shakti Solution</span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto font-light">
              Mumbai&apos;s trusted partner for premium flooring and blinds since years
            </p>
          </div>

          {/* Main Content with Image */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-large">
              <Image
                src="/showroom.png"
                alt="Shakti Solution Showroom"
                fill
                className="object-cover"
              />
            </div>

            {/* Text Content */}
            <div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-6">
                Transforming Spaces with Quality & Expertise
              </h3>
              <p className="text-lg text-neutral-600 leading-relaxed mb-6 font-light">
                Shakti Solution is your trusted partner for premium flooring and blinds in Mumbai.
                Based in Kandivali West, we serve residential and commercial clients with an extensive
                range of products—from wooden flooring and PVC to roller blinds and custom window treatments.
              </p>
              <p className="text-lg text-neutral-600 leading-relaxed font-light">
                Quality, reliability, and customer satisfaction drive everything we do. Our team of
                experienced professionals ensures every installation is completed to perfection, backed
                by our commitment to excellence and attention to detail.
              </p>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Mission */}
            <div className="bg-gradient-to-br from-primary-50 to-white p-8 md:p-10 rounded-2xl shadow-subtle hover:shadow-medium transition-all border border-primary-100">
              <div className="flex items-center mb-6">
                <div className="bg-primary-600 p-4 rounded-xl mr-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">Our Mission</h3>
              </div>
              <p className="text-lg text-neutral-700 leading-relaxed font-light">
                To deliver premium flooring and blinds solutions that transform spaces into
                comfortable, functional, and beautiful environments. We combine quality products
                with expert installation to ensure lasting satisfaction.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-accent-50 to-white p-8 md:p-10 rounded-2xl shadow-subtle hover:shadow-medium transition-all border border-accent-100">
              <div className="flex items-center mb-6">
                <div className="bg-accent-600 p-4 rounded-xl mr-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">Our Vision</h3>
              </div>
              <p className="text-lg text-neutral-700 leading-relaxed font-light">
                To be Mumbai&apos;s trusted partner for interior solutions, known for our extensive
                product range, reliable service, and commitment to customer satisfaction. Every
                project we complete reflects our dedication to quality and excellence.
              </p>
            </div>
          </div>

          {/* Company Stats */}
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white p-10 md:p-16 rounded-2xl shadow-large">
            <h3 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-2">15+</div>
                <div className="text-primary-100 font-light text-lg">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-2">1000+</div>
                <div className="text-primary-100 font-light text-lg">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-2">5000+</div>
                <div className="text-primary-100 font-light text-lg">Installations</div>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold mb-2">100%</div>
                <div className="text-primary-100 font-light text-lg">Quality Assured</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
