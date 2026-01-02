'use client';

import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Restaurant Owner',
    company: 'The Savoy Grill, London',
    image: '👩‍💼',
    rating: 5,
    text: 'TKO Chefs has been instrumental in helping us find exceptional culinary talent. Their understanding of our restaurant\'s needs and culture is unmatched. Every chef they\'ve placed has exceeded our expectations, and their ongoing support is invaluable.',
    highlight: 'Every chef they\'ve placed has exceeded our expectations'
  },
  {
    id: 2,
    name: 'James Anderson',
    role: 'Head of Operations',
    company: 'Grand Hotel Group',
    image: '👨‍💼',
    rating: 5,
    text: 'Working with TKO Chefs has transformed our staffing challenges. Their relief chef service is incredibly reliable, and they always have the right person available when we need them. The quality of chefs in their network is outstanding.',
    highlight: 'Transformed our staffing challenges'
  },
  {
    id: 3,
    name: 'Emma Thompson',
    role: 'Production Manager',
    company: 'BBC Productions',
    image: '👩‍🎬',
    rating: 5,
    text: 'For our film productions, having reliable catering staff is crucial. TKO Chefs understands the unique demands of on-set catering and consistently delivers professional, adaptable teams. They\'ve become our go-to partner.',
    highlight: 'Consistently delivers professional, adaptable teams'
  },
  {
    id: 4,
    name: 'Michael Chen',
    role: 'Executive Chef',
    company: 'Michelin-Starred Restaurant',
    image: '👨‍🍳',
    rating: 5,
    text: 'As a chef, finding the right opportunity can be challenging. TKO Chefs took the time to understand my career goals and matched me with a position that perfectly aligns with my skills and aspirations. Their personalized approach is exceptional.',
    highlight: 'Perfectly aligns with my skills and aspirations'
  },
  {
    id: 5,
    name: 'Rachel Williams',
    role: 'HR Director',
    company: 'Hospitality Chain',
    image: '👩‍💻',
    rating: 5,
    text: 'The consultancy services from TKO Chefs have helped us optimize our kitchen operations significantly. Their insights into industry best practices and strategic recommendations have had a measurable impact on our efficiency and costs.',
    highlight: 'Measurable impact on our efficiency and costs'
  },
  {
    id: 6,
    name: 'David Roberts',
    role: 'Hotel General Manager',
    company: 'Luxury Hotel Group',
    image: '👨‍💼',
    rating: 5,
    text: 'What sets TKO Chefs apart is their attention to detail and commitment to quality. They don\'t just fill positions—they create lasting partnerships. Our collaboration has been seamless, and the results speak for themselves.',
    highlight: 'They create lasting partnerships'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-orange-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text-premium text-premium">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it—hear from the restaurants, hotels, and chefs we've successfully partnered with
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="glass-effect-premium rounded-3xl p-8 md:p-12 premium-shadow-lg hover-lift">
            <div className="flex items-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-4xl mr-6 flex-shrink-0">
                {currentTestimonial.image}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-1">{currentTestimonial.name}</h3>
                <p className="text-gray-600">{currentTestimonial.role}</p>
                <p className="text-sm text-gray-500">{currentTestimonial.company}</p>
              </div>
              <div className="flex space-x-1">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <span key={i} className="text-2xl">⭐</span>
                ))}
              </div>
            </div>
            
            <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6 italic">
              "{currentTestimonial.text}"
            </blockquote>
            
            <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-4 border-l-4 border-orange-500">
              <p className="text-gray-700 font-semibold">
                "{currentTestimonial.highlight}"
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              onClick={() => {
                setCurrentIndex(index);
                setIsAutoPlaying(false);
              }}
              className={`glass-effect rounded-2xl p-6 cursor-pointer transition-all duration-300 hover-lift ${
                currentIndex === index ? 'ring-2 ring-orange-500 scale-105' : ''
              }`}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-2xl mr-3">
                  {testimonial.image}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm line-clamp-3">{testimonial.text}</p>
              <div className="flex mt-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-sm">⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsAutoPlaying(false);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? 'bg-orange-500 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text-premium mb-2">98%</div>
            <div className="text-gray-600 font-medium">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text-premium mb-2">4.9/5</div>
            <div className="text-gray-600 font-medium">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text-premium mb-2">95%</div>
            <div className="text-gray-600 font-medium">Retention Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold gradient-text-premium mb-2">24hr</div>
            <div className="text-gray-600 font-medium">Average Response Time</div>
          </div>
        </div>
      </div>
    </section>
  );
}

