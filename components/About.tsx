export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            About <span className="text-blue-600">Shakti Solution</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Mission */}
            <div className="bg-blue-50 p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-blue-600 p-3 rounded-full mr-4">
                  <svg
                    className="w-6 h-6 text-white"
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
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To transform every space into a masterpiece by providing premium quality blinds, 
                wallpapers, and carpets. We are committed to delivering exceptional products and 
                services that enhance the beauty and comfort of your homes and offices.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-blue-50 p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-blue-600 p-3 rounded-full mr-4">
                  <svg
                    className="w-6 h-6 text-white"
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
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                To be Mumbai's most trusted name in interior decor solutions, recognized for 
                our exceptional quality, innovative designs, and customer satisfaction. We envision 
                every home and office adorned with our premium blinds, wallpapers, and carpets.
              </p>
            </div>
          </div>

          {/* Company Information */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 md:p-12 rounded-lg shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">Who We Are</h3>
            <p className="text-lg leading-relaxed mb-6 text-center max-w-4xl mx-auto">
              Shakti Solution is your premier destination for high-quality window blinds, designer wallpapers, 
              and luxury carpets in Mumbai. Located in Kandivali West, we serve residential and commercial 
              clients across Maharashtra with an extensive range of products that combine style, functionality, 
              and durability.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="text-blue-100">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">5000+</div>
                <div className="text-blue-100">Installations Done</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-blue-100">Quality Assured</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
