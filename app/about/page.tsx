import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - TKO Chefs Recruitment Ltd',
  description: 'Learn about TKO Chefs Recruitment Ltd, your trusted partner in hospitality recruitment',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text animate-slide-up">
            About TKO Chefs Recruitment Ltd
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Your Partner in Hospitality Recruitment
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                TKO Chefs Recruitment Ltd is a reputable agency with a commitment to providing high-quality chef recruitment services for the hospitality sector. Our expertise extends to consultancy services, helping businesses thrive in a competitive market.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                With a focus on building lasting relationships, we ensure every placement meets the unique needs of our clients. We understand that the right chef can transform a kitchen, elevate a menu, and enhance the entire dining experience.
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-8 shadow-xl">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white text-xl mr-4 flex-shrink-0">
                    🎯
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Excellence</h3>
                    <p className="text-gray-600">We maintain the highest standards in every placement</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-xl mr-4 flex-shrink-0">
                    💡
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Innovation</h3>
                    <p className="text-gray-600">Staying ahead of industry trends and requirements</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg flex items-center justify-center text-white text-xl mr-4 flex-shrink-0">
                    🤝
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">Partnership</h3>
                    <p className="text-gray-600">Building long-term relationships with clients and chefs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text">
            Our Story
          </h2>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              We are a newly developed chef recruitment agency dedicated to sourcing top culinary talent for various sectors in hospitality. Our journey began with a simple yet powerful vision: to bridge the gap between exceptional chefs and outstanding opportunities.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              With extensive experience in hospitality consultancy and catering recruitment for film and television, we've developed a unique understanding of the diverse needs within the culinary industry. From high-end restaurants to film sets, from hotels to private events, we've seen it all.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our team combines deep industry knowledge with a personal touch. We don't just fill positions—we create matches that benefit both chefs and establishments. Every placement is carefully considered, ensuring alignment of skills, values, and goals.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Our Expertise
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Hospitality Sector</h3>
              <p className="text-gray-600 mb-4">
                We specialize in placing chefs across all sectors of hospitality, including:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Fine dining restaurants
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Hotels and resorts
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Casual dining establishments
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Private clubs and events
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Corporate catering
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Film & Television</h3>
              <p className="text-gray-600 mb-4">
                Our specialized experience in film and TV catering includes:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  On-set catering teams
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Location-based catering
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Production support staff
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  Specialized dietary requirements
                </li>
                <li className="flex items-center">
                  <span className="text-orange-500 mr-2">✓</span>
                  High-volume production catering
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Our Values
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-bold text-gray-800 mb-2">Reliability</h3>
              <p className="text-sm text-gray-600">Consistent, dependable service you can count on</p>
            </div>
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="font-bold text-gray-800 mb-2">Quality</h3>
              <p className="text-sm text-gray-600">Only the highest caliber chefs and service</p>
            </div>
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-bold text-gray-800 mb-2">Communication</h3>
              <p className="text-sm text-gray-600">Clear, transparent, and responsive</p>
            </div>
            <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-bold text-gray-800 mb-2">Innovation</h3>
              <p className="text-sm text-gray-600">Adapting to industry changes and needs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-500 via-red-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how we can help you find the perfect culinary talent or your next career opportunity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="px-8 py-4 bg-white text-orange-500 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Get in Touch
            </a>
            <a href="/services" className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30">
              View Services
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

