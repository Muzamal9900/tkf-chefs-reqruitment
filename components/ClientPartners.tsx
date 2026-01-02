'use client';

const partners = [
  { name: 'Michelin Restaurants', logo: '🏆', description: 'Fine Dining' },
  { name: 'Grand Hotels', logo: '🏨', description: 'Luxury Hospitality' },
  { name: 'BBC Productions', logo: '📺', description: 'Film & TV' },
  { name: 'Restaurant Groups', logo: '🍽️', description: 'Multi-Location' },
  { name: 'Event Caterers', logo: '🎉', description: 'Special Events' },
  { name: 'Private Clubs', logo: '🎩', description: 'Exclusive Venues' },
];

export default function ClientPartners() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text-premium text-premium">
            Trusted By Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're proud to partner with some of the UK's most prestigious establishments
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group glass-effect rounded-2xl p-6 text-center hover-lift transition-all duration-300"
            >
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {partner.logo}
              </div>
              <h3 className="font-bold text-gray-800 mb-1">{partner.name}</h3>
              <p className="text-sm text-gray-600">{partner.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-2">Join our growing network of satisfied clients</p>
          <a
            href="/contact"
            className="text-orange-500 font-semibold hover:text-orange-600 transition-colors"
          >
            Become a Partner →
          </a>
        </div>
      </div>
    </section>
  );
}

