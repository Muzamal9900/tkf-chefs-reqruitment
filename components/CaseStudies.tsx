'use client';

import Link from 'next/link';

const caseStudies = [
  {
    id: 1,
    title: 'Michelin-Starred Restaurant Transformation',
    client: 'The Savoy Grill, London',
    challenge: 'Needed to replace head chef within 2 weeks while maintaining Michelin standards',
    solution: 'We conducted an intensive search, identifying 3 exceptional candidates within 48 hours. After thorough interviews and kitchen trials, we placed a chef with 15 years of fine dining experience.',
    results: [
      'Chef placed within 10 days',
      'Maintained Michelin star rating',
      'Menu innovation increased customer satisfaction by 23%',
      'Zero disruption to service'
    ],
    category: 'Chef Recruitment',
    duration: '10 days',
    image: '🏆'
  },
  {
    id: 2,
    title: 'Film Production Catering Excellence',
    client: 'Major Film Studio Production',
    challenge: 'Required 25-person catering team for 3-month location shoot with varying dietary requirements',
    solution: 'Assembled a specialized team with experience in high-volume production catering, including chefs trained in vegan, halal, and kosher preparation.',
    results: [
      'Full team deployed within 1 week',
      'Zero complaints from cast and crew',
      'On-time meal service throughout production',
      'Cost savings of 18% vs. previous productions'
    ],
    category: 'Film & TV Catering',
    duration: '3 months',
    image: '🎬'
  },
  {
    id: 3,
    title: 'Hotel Chain Operational Optimization',
    client: 'Grand Hotel Group (12 properties)',
    challenge: 'High kitchen costs and inconsistent food quality across multiple locations',
    solution: 'Conducted comprehensive consultancy across all properties, implementing standardized processes, training programs, and strategic staffing recommendations.',
    results: [
      'Kitchen costs reduced by 22%',
      'Food quality consistency improved by 35%',
      'Staff retention increased by 40%',
      'Customer satisfaction scores up 18%'
    ],
    category: 'Hospitality Consultancy',
    duration: '6 months',
    image: '🏨'
  },
  {
    id: 4,
    title: 'Rapid Relief Staff Deployment',
    client: 'Restaurant Chain (Emergency Coverage)',
    challenge: 'Sudden staff shortage during peak season affecting 8 locations simultaneously',
    solution: 'Leveraged our extensive network to deploy qualified relief chefs to all locations within 24 hours, with ongoing support throughout the busy period.',
    results: [
      'All positions filled within 24 hours',
      'Zero service interruptions',
      'Maintained quality standards across all locations',
      'Extended partnership for ongoing relief coverage'
    ],
    category: 'Chef Recruitment',
    duration: '2 weeks',
    image: '⚡'
  }
];

export default function CaseStudies() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text-premium text-premium">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real partnerships. Discover how we've helped restaurants, hotels, and productions achieve their goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className="group glass-effect-premium rounded-3xl p-8 premium-shadow-lg hover-lift overflow-hidden relative"
            >
              {/* Category Badge */}
              <div className="absolute top-6 right-6">
                <span className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold rounded-full">
                  {study.category}
                </span>
              </div>

              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-4xl mb-6">
                {study.image}
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 text-premium">
                {study.title}
              </h3>
              
              <div className="mb-6">
                <p className="text-gray-600 font-semibold mb-2">Client: {study.client}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>⏱️ {study.duration}</span>
                  <span>•</span>
                  <span>{study.category}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                    Challenge
                  </h4>
                  <p className="text-gray-600 text-sm">{study.challenge}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Solution
                  </h4>
                  <p className="text-gray-600 text-sm">{study.solution}</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-l-4 border-orange-500">
                <h4 className="font-semibold text-gray-800 mb-3">Results:</h4>
                <ul className="space-y-2">
                  {study.results.map((result, i) => (
                    <li key={i} className="flex items-start text-sm text-gray-700">
                      <span className="text-orange-500 mr-2 mt-1">✓</span>
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 glow-effect"
          >
            Start Your Success Story
          </Link>
        </div>
      </div>
    </section>
  );
}

