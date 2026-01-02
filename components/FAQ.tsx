'use client';

import { useState } from 'react';

const faqs = [
  {
    id: 1,
    question: 'How quickly can you provide a chef?',
    answer: 'For urgent requirements, we can often provide qualified chefs within 24-48 hours. Our extensive network of pre-screened chefs allows us to respond quickly to emergency staffing needs. For permanent placements, we typically complete the process within 2-3 weeks, ensuring we find the perfect match for your establishment.',
    category: 'General'
  },
  {
    id: 2,
    question: 'What types of chefs do you recruit?',
    answer: 'We recruit chefs at all levels, from Commis Chefs to Executive Head Chefs, across all culinary specializations. This includes fine dining chefs, pastry chefs, sous chefs, relief chefs, and specialized roles such as vegan chefs, halal-certified chefs, and chefs with experience in specific cuisines. We also provide catering teams for events and film productions.',
    category: 'Recruitment'
  },
  {
    id: 3,
    question: 'Do you verify chef qualifications and experience?',
    answer: 'Absolutely. Every chef in our network undergoes a comprehensive screening process including: verification of qualifications and certifications, reference checks from previous employers, skills assessment, background checks, and in some cases, practical kitchen trials. We maintain detailed profiles of each chef to ensure perfect matches.',
    category: 'Recruitment'
  },
  {
    id: 4,
    question: 'What areas do you cover?',
    answer: 'We provide chef recruitment services across the entire United Kingdom, with particular strength in London, Manchester, Birmingham, Edinburgh, and other major cities. Our network extends to rural locations and we regularly place chefs in hotels, restaurants, and catering facilities throughout the country.',
    category: 'General'
  },
  {
    id: 5,
    question: 'How does your consultancy service work?',
    answer: 'Our hospitality consultancy begins with a comprehensive assessment of your operations. We analyze kitchen efficiency, menu profitability, staff structure, and operational processes. Based on our findings, we provide detailed recommendations, implementation support, and ongoing guidance to help optimize your hospitality business. This can include menu development, cost management strategies, staff training programs, and operational best practices.',
    category: 'Consultancy'
  },
  {
    id: 6,
    question: 'What makes your film & TV catering different?',
    answer: 'Our film & TV catering service is specifically tailored to the unique demands of production environments. Our teams understand irregular schedules, location-based challenges, dietary requirements for large crews, and the need for flexibility. We provide experienced catering staff who are accustomed to long hours, changing locations, and high-volume meal preparation. Many of our chefs have extensive experience working on major productions.',
    category: 'Film & TV'
  },
  {
    id: 7,
    question: 'What are your fees and payment terms?',
    answer: 'Our fee structure varies depending on the type of service and placement. For permanent placements, we typically charge a percentage of the annual salary, payable upon successful placement. For temporary and relief staff, we operate on a flexible basis. Consultancy services are quoted based on project scope. We\'re transparent about all costs upfront and offer competitive rates. Contact us for a detailed quote tailored to your needs.',
    category: 'General'
  },
  {
    id: 8,
    question: 'Do you offer ongoing support after placement?',
    answer: 'Yes, we believe in building long-term relationships. We conduct follow-up checks after placements to ensure both parties are satisfied. If any issues arise, we work proactively to resolve them. We also offer ongoing support for career development, additional staffing needs, and operational advice. Our commitment extends beyond the initial placement.',
    category: 'Recruitment'
  },
  {
    id: 9,
    question: 'Can you help with specialized dietary requirements?',
    answer: 'Absolutely. We have chefs experienced in vegan, vegetarian, halal, kosher, gluten-free, and other specialized dietary requirements. We can also source chefs with experience in specific cuisines such as Asian, Mediterranean, Middle Eastern, or fusion cooking. Just let us know your specific needs, and we\'ll match you with appropriately qualified chefs.',
    category: 'Recruitment'
  },
  {
    id: 10,
    question: 'What if a placed chef doesn\'t work out?',
    answer: 'We stand behind our placements. If a chef doesn\'t meet expectations within the initial period (typically 30-90 days depending on the role), we\'ll work to find a replacement at no additional cost. We take time to understand your needs upfront to minimize this scenario, but we\'re committed to ensuring your satisfaction.',
    category: 'Recruitment'
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqs.map(faq => faq.category)))];

  const filteredFaqs = selectedCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text-premium text-premium">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our services
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => (
            <div
              key={faq.id}
              className="glass-effect-premium rounded-2xl overflow-hidden premium-shadow hover-lift transition-all duration-300"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-white/50 transition-colors"
              >
                <span className="font-bold text-gray-800 text-lg pr-8">{faq.question}</span>
                <span className={`text-2xl text-orange-500 transition-transform duration-300 flex-shrink-0 ${
                  openId === faq.id ? 'rotate-180' : ''
                }`}>
                  ▼
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openId === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5 pt-0">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

