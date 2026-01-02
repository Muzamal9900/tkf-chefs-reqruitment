'use client';

import Link from 'next/link';
import Testimonials from '@/components/Testimonials';
import CaseStudies from '@/components/CaseStudies';
import FAQ from '@/components/FAQ';
import ClientPartners from '@/components/ClientPartners';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text animate-slide-up">
            Your Trusted Partner in Chef Recruitment
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            At TKO Chefs Recruitment Ltd, we specialize in providing reliable, consistent, and high-quality relief staff for the hospitality sector across the UK. Our dedicated team ensures that you find the perfect match for your culinary needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Link href="/services" className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Find Your Chef
            </Link>
            <Link href="/about" className="px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-200">
              Discover More
            </Link>
          </div>
        </div>

        {/* Floating decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </section>

      {/* Introduction Section - Enhanced */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text-premium text-premium">
              Discover TKO Chefs Recruitment Ltd
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-4xl mx-auto mb-8">
              We are a newly developed chef recruitment agency dedicated to sourcing top culinary talent for various sectors in hospitality. With extensive experience in hospitality consultancy and catering recruitment for film and television, we connect clients with reliable staff.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="glass-effect-premium rounded-2xl p-8 premium-shadow">
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-premium flex items-center">
                <span className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-white text-xl mr-4">🎯</span>
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To uphold the highest standards in chef recruitment and ensure complete satisfaction for both clients and chefs. We believe that the right chef can transform a kitchen, elevate a menu, and create unforgettable dining experiences.
              </p>
            </div>

            <div className="glass-effect-premium rounded-2xl p-8 premium-shadow">
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-premium flex items-center">
                <span className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-xl mr-4">💎</span>
                Our Promise
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Every placement is carefully curated to match not just skills and experience, but also cultural fit and long-term potential. We're committed to building lasting relationships that benefit everyone involved.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link href="/about" className="inline-block px-10 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 glow-effect">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section - Premium */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.1),transparent_70%)]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-premium text-premium">
              Our Track Record
            </h2>
            <p className="text-xl text-gray-600">
              Numbers that speak to our commitment and success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                number: '500+',
                label: 'Chefs Successfully Placed',
                description: 'Across all levels and specializations',
                icon: '👨‍🍳',
                color: 'from-orange-500 to-red-500'
              },
              {
                number: '200+',
                label: 'Satisfied Clients',
                description: 'Restaurants, hotels, and productions',
                icon: '⭐',
                color: 'from-blue-500 to-purple-500'
              },
              {
                number: '50+',
                label: 'Film & TV Productions',
                description: 'Major studio and independent projects',
                icon: '🎬',
                color: 'from-pink-500 to-orange-500'
              },
              {
                number: '24/7',
                label: 'Support Available',
                description: 'Round-the-clock assistance',
                icon: '🔄',
                color: 'from-green-500 to-teal-500'
              }
            ].map((stat, index) => (
              <div
                key={index}
                className="glass-effect-premium rounded-3xl p-8 text-center hover-lift premium-shadow group"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <div className={`text-5xl md:text-6xl font-bold gradient-text-premium mb-2`}>
                  {stat.number}
                </div>
                <div className="text-lg font-bold text-gray-800 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="glass-effect rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold gradient-text-premium mb-2">98%</div>
              <div className="text-gray-600 font-medium">Client Satisfaction Rate</div>
              <div className="text-xs text-gray-500 mt-1">Based on post-placement surveys</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold gradient-text-premium mb-2">4.9/5</div>
              <div className="text-gray-600 font-medium">Average Client Rating</div>
              <div className="text-xs text-gray-500 mt-1">From verified reviews</div>
            </div>
            <div className="glass-effect rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold gradient-text-premium mb-2">95%</div>
              <div className="text-gray-600 font-medium">Placement Retention</div>
              <div className="text-xs text-gray-500 mt-1">Long-term success rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Our Services
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl mb-6 flex items-center justify-center text-white text-2xl font-bold">
                  👨‍🍳
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Chef Recruitment</h3>
                <p className="text-gray-600 mb-6">
                  Expertly matching top chefs with culinary positions across the UK.
                </p>
                <Link href="/services#chef-recruitment" className="inline-block px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  Learn More
                </Link>
              </div>
            </div>

            {/* Service 2 */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl mb-6 flex items-center justify-center text-white text-2xl font-bold">
                  🏢
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Hospitality Consultancy</h3>
                <p className="text-gray-600 mb-6">
                  Providing insights and strategies to enhance your hospitality operations.
                </p>
                <a href="#contact" className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  Contact Us
                </a>
              </div>
            </div>

            {/* Service 3 */}
            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl mb-6 flex items-center justify-center text-white text-2xl font-bold">
                  🎬
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Film & TV Catering Recruitment</h3>
                <p className="text-gray-600 mb-6">
                  Connecting film productions with specialized catering staff.
                </p>
                <a href="#contact" className="inline-block px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Why Choose TKO Chefs?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl mb-6 flex items-center justify-center text-white text-3xl">
                ⚡
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Fast Response</h3>
              <p className="text-gray-600">
                We understand the urgency in hospitality. Our team responds quickly to your staffing needs, ensuring minimal disruption to your operations.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl mb-6 flex items-center justify-center text-white text-3xl">
                ✓
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Verified Talent</h3>
              <p className="text-gray-600">
                All our chefs undergo thorough screening and verification processes. We ensure they meet the highest standards of skill and professionalism.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl mb-6 flex items-center justify-center text-white text-3xl">
                🤝
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Personalized Service</h3>
              <p className="text-gray-600">
                We take time to understand your unique needs and culture, ensuring the perfect match between your establishment and our chefs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section - Detailed */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text-premium text-premium">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach that ensures perfect matches every time
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl flex items-center justify-center text-white text-4xl font-bold mx-auto transform group-hover:scale-110 transition-transform duration-300 premium-shadow">
                  1
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-premium">Discovery</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                We begin with an in-depth consultation to understand your unique requirements, company culture, kitchen dynamics, and long-term goals. This comprehensive discovery phase ensures we have all the information needed to find your perfect match.
              </p>
              <ul className="text-sm text-gray-500 space-y-1 text-left max-w-xs mx-auto">
                <li>• Needs assessment</li>
                <li>• Culture fit analysis</li>
                <li>• Budget & timeline discussion</li>
              </ul>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center text-white text-4xl font-bold mx-auto transform group-hover:scale-110 transition-transform duration-300 premium-shadow">
                  2
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-premium">Search & Match</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our experienced team leverages our extensive network of pre-screened chefs to identify candidates who match your specific criteria. We use advanced matching algorithms combined with human expertise to create a curated shortlist.
              </p>
              <ul className="text-sm text-gray-500 space-y-1 text-left max-w-xs mx-auto">
                <li>• Network search</li>
                <li>• Skills matching</li>
                <li>• Candidate shortlisting</li>
              </ul>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-orange-500 rounded-3xl flex items-center justify-center text-white text-4xl font-bold mx-auto transform group-hover:scale-110 transition-transform duration-300 premium-shadow">
                  3
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-premium">Vetting & Selection</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Every candidate undergoes rigorous screening including reference checks, background verification, skills assessment, and where appropriate, practical kitchen trials. We present only the most qualified candidates for your consideration.
              </p>
              <ul className="text-sm text-gray-500 space-y-1 text-left max-w-xs mx-auto">
                <li>• Reference verification</li>
                <li>• Skills assessment</li>
                <li>• Background checks</li>
              </ul>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-500 rounded-3xl flex items-center justify-center text-white text-4xl font-bold mx-auto transform group-hover:scale-110 transition-transform duration-300 premium-shadow">
                  4
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 text-premium">Placement & Support</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                We facilitate smooth introductions and provide comprehensive onboarding support. Our relationship doesn't end at placement—we offer ongoing support, follow-up checks, and are always available to assist with any future needs.
              </p>
              <ul className="text-sm text-gray-500 space-y-1 text-left max-w-xs mx-auto">
                <li>• Smooth onboarding</li>
                <li>• Ongoing support</li>
                <li>• Follow-up checks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Case Studies Section */}
      <CaseStudies />

      {/* Client Partners Section */}
      <ClientPartners />

      {/* Industries We Serve */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text-premium text-premium">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive chef recruitment solutions across diverse hospitality sectors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Fine Dining',
                description: 'Michelin-starred restaurants, upscale dining establishments, and culinary destinations requiring exceptional talent',
                icon: '🍽️',
                features: ['Head Chefs', 'Sous Chefs', 'Pastry Chefs', 'Specialty Cuisine']
              },
              {
                title: 'Hotels & Resorts',
                description: 'Luxury hotels, boutique properties, and resort destinations needing comprehensive kitchen teams',
                icon: '🏨',
                features: ['Executive Chefs', 'Banquet Chefs', 'Room Service', 'Multi-Outlet']
              },
              {
                title: 'Film & Television',
                description: 'Production catering teams for location shoots, studio productions, and special events',
                icon: '🎬',
                features: ['On-Set Catering', 'Location Teams', 'High-Volume', 'Flexible Hours']
              },
              {
                title: 'Corporate Catering',
                description: 'Business dining, corporate events, and office catering requiring professional culinary services',
                icon: '💼',
                features: ['Event Catering', 'Corporate Dining', 'Meal Prep', 'Bulk Service']
              },
              {
                title: 'Private Clubs',
                description: 'Exclusive members clubs, private dining, and bespoke culinary experiences',
                icon: '🎩',
                features: ['Private Dining', 'Exclusive Events', 'Bespoke Menus', 'VIP Service']
              },
              {
                title: 'Casual Dining',
                description: 'Restaurant chains, casual establishments, and high-volume operations',
                icon: '🍕',
                features: ['Chain Restaurants', 'High-Volume', 'Consistent Quality', 'Multi-Location']
              },
              {
                title: 'Event Catering',
                description: 'Weddings, corporate events, festivals, and special occasion catering',
                icon: '🎉',
                features: ['Wedding Catering', 'Corporate Events', 'Festivals', 'Pop-Ups']
              },
              {
                title: 'Healthcare & Care',
                description: 'Hospitals, care homes, and healthcare facilities requiring specialized dietary expertise',
                icon: '🏥',
                features: ['Dietary Specialists', 'Nutrition Focus', 'Compliance', 'Specialized Diets']
              }
            ].map((industry, index) => (
              <div
                key={index}
                className="glass-effect-premium rounded-2xl p-6 hover-lift premium-shadow group"
              >
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {industry.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800 text-premium">{industry.title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{industry.description}</p>
                <ul className="space-y-2">
                  {industry.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* CTA Section - Premium */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-500 via-red-500 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-premium text-shadow-premium">
            Ready to Transform Your Kitchen?
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-95 leading-relaxed">
            Join hundreds of satisfied clients who trust TKO Chefs for their culinary staffing needs. Let's discuss how we can help you find the perfect chef or advance your culinary career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="px-10 py-5 bg-white text-orange-500 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 glow-effect"
            >
              Get Started Today
            </Link>
            <Link 
              href="/services" 
              className="px-10 py-5 bg-white/20 backdrop-blur-md text-white rounded-full font-bold text-lg hover:bg-white/30 transition-all duration-300 border-2 border-white/30"
            >
              Explore Our Services
            </Link>
          </div>
          
          <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-sm opacity-90">Support Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">98%</div>
              <div className="text-sm opacity-90">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-90">Successful Placements</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

