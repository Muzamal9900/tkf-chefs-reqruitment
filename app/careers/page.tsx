import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Career Opportunities - TKO Chefs Recruitment Ltd',
  description: 'Explore chef career opportunities and join our network of culinary professionals',
};

export default function CareersPage() {
  const jobOpenings = [
    {
      title: 'Head Chef',
      location: 'London, UK',
      type: 'Permanent',
      description: 'We are seeking an experienced Head Chef for a prestigious fine dining restaurant in Central London. The ideal candidate will have 5+ years of experience in high-end establishments.',
      requirements: ['5+ years head chef experience', 'Fine dining background', 'Strong leadership skills', 'Creative menu development'],
    },
    {
      title: 'Sous Chef',
      location: 'Manchester, UK',
      type: 'Permanent',
      description: 'A leading restaurant group is looking for a talented Sous Chef to join their team. This role offers excellent career progression opportunities.',
      requirements: ['3+ years sous chef experience', 'Strong technical skills', 'Team management experience', 'Passion for culinary excellence'],
    },
    {
      title: 'Relief Chef',
      location: 'Various Locations',
      type: 'Flexible',
      description: 'Join our network of relief chefs working across the UK. Perfect for chefs seeking flexible working arrangements and variety.',
      requirements: ['2+ years chef experience', 'Flexible availability', 'Reliable and professional', 'Adaptable to different kitchens'],
    },
    {
      title: 'Film & TV Catering Chef',
      location: 'Various Film Locations',
      type: 'Contract',
      description: 'Exciting opportunities for chefs interested in working on film and television productions. Experience the unique world of on-set catering.',
      requirements: ['Catering experience', 'Ability to work long hours', 'Flexible with locations', 'High-volume cooking experience'],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-10"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text animate-slide-up">
            Career Opportunities
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Join our network of exceptional chefs and discover your next opportunity
          </p>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Why Join Our Network?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl mb-6 flex items-center justify-center text-white text-3xl">
                🎯
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Quality Opportunities</h3>
              <p className="text-gray-600">
                We work with the best establishments across the UK, ensuring you have access to top-tier opportunities that match your skills and career goals.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl mb-6 flex items-center justify-center text-white text-3xl">
                🤝
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Personal Support</h3>
              <p className="text-gray-600">
                Our team provides ongoing support throughout your career journey, from placement to professional development and beyond.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl mb-6 flex items-center justify-center text-white text-3xl">
                📈
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Career Growth</h3>
              <p className="text-gray-600">
                We help you build your career with opportunities for advancement, skill development, and exposure to diverse culinary environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Current Job Openings
          </h2>
          
          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-2xl font-bold text-gray-800">{job.title}</h3>
                      <span className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold rounded-full">
                        {job.type}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">📍 {job.location}</p>
                    <p className="text-gray-700 mb-4">{job.description}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Key Requirements:</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {job.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center text-gray-600">
                        <span className="text-orange-500 mr-2">✓</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link
                  href="/contact"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Register</h3>
              <p className="text-gray-600">Submit your CV and details through our contact form</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Interview</h3>
              <p className="text-gray-600">We'll review your experience and discuss your career goals</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Match</h3>
              <p className="text-gray-600">We match you with opportunities that fit your skills and preferences</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Placement</h3>
              <p className="text-gray-600">Start your new role with our ongoing support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-500 via-red-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Take the Next Step?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Whether you're looking for a permanent position or flexible opportunities, we're here to help you find the perfect fit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-8 py-4 bg-white text-orange-500 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Submit Your CV
            </Link>
            <Link href="/services" className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

