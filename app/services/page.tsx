import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services - TKO Chefs Recruitment Ltd',
  description: 'Comprehensive chef recruitment services for hospitality, consultancy, and film & TV catering',
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text-premium text-premium animate-slide-up">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Comprehensive chef recruitment solutions tailored to your unique needs
          </p>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
            From permanent placements to emergency relief staff, from fine dining to film sets—we provide end-to-end solutions for all your culinary staffing requirements.
          </p>
        </div>
      </section>

      {/* Chef Recruitment Service */}
      <section id="chef-recruitment" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl mb-6 flex items-center justify-center text-white text-4xl">
                👨‍🍳
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-premium text-premium">
                Chef Recruitment
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Expertly matching top chefs with culinary positions across the UK. We understand that finding the right chef is crucial for your establishment's success. Our comprehensive recruitment process ensures we find candidates who not only have the right skills but also fit your team's culture and values.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="text-orange-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Permanent Placements</h3>
                    <p className="text-gray-600">Long-term chef positions for restaurants, hotels, and establishments</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Temporary & Relief Staff</h3>
                    <p className="text-gray-600">Flexible staffing solutions for busy periods, holidays, and cover needs</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">All Chef Levels</h3>
                    <p className="text-gray-600">From Commis to Head Chef, we place talent at every level</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Specialized Cuisines</h3>
                    <p className="text-gray-600">Chefs specializing in various cuisines and dietary requirements</p>
                  </div>
                </div>
              </div>
              <Link href="/contact" className="inline-block px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Get Started
              </Link>
            </div>
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">What We Offer</h3>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center mr-3">1</span>
                  Comprehensive candidate screening
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center mr-3">2</span>
                  Skills and reference verification
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center mr-3">3</span>
                  Cultural fit assessment
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center mr-3">4</span>
                  Ongoing support and follow-up
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hospitality Consultancy Service */}
      <section id="consultancy" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Consultancy Areas</h3>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">1</span>
                  Menu development and optimization
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">2</span>
                  Kitchen operations efficiency
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">3</span>
                  Staff training and development
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">4</span>
                  Cost management strategies
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-6 flex items-center justify-center text-white text-4xl">
                🏢
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-premium text-premium">
                Hospitality Consultancy
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Providing insights and strategies to enhance your hospitality operations. Beyond recruitment, we offer expert consultancy services to help your business thrive in a competitive market. Our team brings years of industry experience to help you optimize every aspect of your operation.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="text-blue-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Operational Excellence</h3>
                    <p className="text-gray-600">Streamline your kitchen operations for maximum efficiency</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-blue-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Strategic Planning</h3>
                    <p className="text-gray-600">Develop long-term strategies for growth and sustainability</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-blue-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Market Analysis</h3>
                    <p className="text-gray-600">Understand market trends and position your business accordingly</p>
                  </div>
                </div>
              </div>
              <Link href="/contact" className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Film & TV Catering Service */}
      <section id="film-tv" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl mb-6 flex items-center justify-center text-white text-4xl">
                🎬
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-premium text-premium">
                Film & TV Catering Recruitment
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Connecting film productions with specialized catering staff. Our unique expertise in the film and television industry means we understand the specific challenges and requirements of on-set catering. From location shoots to studio productions, we provide reliable, professional catering teams.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="text-pink-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">On-Set Catering Teams</h3>
                    <p className="text-gray-600">Complete catering solutions for film and TV productions</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-pink-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Location-Based Services</h3>
                    <p className="text-gray-600">Catering staff ready to work in various locations and conditions</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-pink-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Flexible Scheduling</h3>
                    <p className="text-gray-600">Staff available for irregular hours and extended shoots</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-pink-500 mr-3 text-xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Specialized Requirements</h3>
                    <p className="text-gray-600">Catering for dietary restrictions, large crews, and special events</p>
                  </div>
                </div>
              </div>
              <Link href="/contact" className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Contact Us
              </Link>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-orange-100 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Why Choose Us for Film & TV</h3>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center mr-3">1</span>
                  Industry-specific experience
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center mr-3">2</span>
                  Understanding of production schedules
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center mr-3">3</span>
                  Reliable, professional staff
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center mr-3">4</span>
                  Quick response to urgent needs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text-premium text-premium">
            Our Process
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Consultation</h3>
              <p className="text-gray-600">We discuss your specific needs, requirements, and expectations</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Search & Match</h3>
              <p className="text-gray-600">Our team searches our network to find the perfect candidates</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Screening</h3>
              <p className="text-gray-600">Thorough vetting including skills, references, and background checks</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Placement</h3>
              <p className="text-gray-600">We facilitate introductions and provide ongoing support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-500 via-red-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us today to discuss how we can help with your recruitment or consultancy needs.
          </p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-white text-orange-500 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Contact Us Now
          </Link>
        </div>
      </section>
    </main>
  );
}

