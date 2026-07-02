import { useEffect, useRef, useState } from 'react';

const QuoteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const Testimonials = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Mrs. Priya Sharma',
      role: 'Parent of Class 5 Student',
      content: 'SSR International School has been a blessing for our family. The teachers are incredibly dedicated, and my son has grown tremendously in both academics and confidence. The personalized attention he receives is remarkable.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    },
    {
      name: 'Mr. Rajesh Kumar',
      role: 'Parent of Class 3 Student',
      content: 'The modern facilities and smart classrooms have made learning so engaging for my daughter. She looks forward to going to school every day. The school truly lives up to its promise of holistic development.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a81dd778866?w=150',
    },
    {
      name: 'Mrs. Anita Patel',
      role: 'Parent of UKG Student',
      content: 'As a working mother, I was worried about finding the right school with hostel facilities. SSR has exceeded all expectations. The hostel is like a second home, and my child is well taken care of.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    },
    {
      name: 'Dr. Amit Singh',
      role: 'Parent of Class 7 Student',
      content: 'The sports academy and extracurricular activities have helped my son discover his passion for cricket. The balance between academics and sports at SSR is exactly what we were looking for.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    },
    {
      name: 'Mrs. Sunita Verma',
      role: 'Parent of Class 4 Student',
      content: 'The teachers at SSR go above and beyond. They not only focus on academic excellence but also on character building. I have seen a positive transformation in my child over the past year.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d6549d2?w=150',
    },
  ];

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-[#0e1f47] via-[#163d97] to-[#1859e0] relative overflow-hidden" ref={sectionRef}>
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#daab2c]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#daab2c]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#daab2c]/20 text-[#daab2c] rounded-full text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            What <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Parents Say</span> About Us
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Hear from our parent community about their experience with SSR International School
            and how we've made a positive impact on their children's lives.
          </p>
        </div>

        {/* Testimonials Slider (Mobile) / Grid (Desktop) */}
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Mobile Slider */}
          <div className="md:hidden relative">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ${
                  currentSlide === index ? 'opacity-100' : 'opacity-0 hidden'
                }`}
              >
                <div className="bg-[#daab2c]/10 backdrop-blur-xl border border-[#daab2c]/30 rounded-3xl p-8 relative overflow-hidden group">
                  <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity text-[#daab2c]">
                    <QuoteIcon />
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-[#daab2c]">
                        <StarIcon />
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-[#daab2c]/20">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-white">{testimonial.name}</h4>
                      <p className="text-gray-400 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index ? 'bg-[#daab2c]' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div
                key={index}
                className={`bg-[#daab2c]/10 backdrop-blur-xl border border-[#daab2c]/30 rounded-3xl p-8 relative overflow-hidden group hover:-translate-y-2 transition-transform ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity text-[#daab2c]">
                  <QuoteIcon />
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-[#daab2c]">
                      <StarIcon />
                    </span>
                  ))}
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-[#daab2c]/20">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-gray-400 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { value: '98%', label: 'Parent Satisfaction' },
            { value: '500+', label: 'Happy Families' },
            { value: '4.9', label: 'Average Rating' },
            { value: '100%', label: 'Would Recommend' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-[#daab2c]/10 backdrop-blur-xl border border-[#daab2c]/30"
            >
              <p className="text-3xl md:text-4xl font-bold text-[#daab2c] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
