import { useEffect, useRef, useState } from 'react';

const TargetIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.7A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.3c0 2.49 1.51 4.24 3 5.7l7 7Z" />
  </svg>
);

const AwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 3-3 3 3" />
    <path d="m12 9 3-3 3 3" />
    <path d="M6 15h12" />
    <path d="M6 18h12" />
    <rect width="12" height="14" x="6" y="4" rx="2" />
    <path d="M12 11v3" />
  </svg>
);

const About = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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

  const values = [
    {
      icon: TargetIcon,
      title: 'Our Mission',
      description: 'To provide quality education that fosters intellectual curiosity, critical thinking, and character development in a nurturing environment.',
    },
    {
      icon: EyeIcon,
      title: 'Our Vision',
      description: 'To be a leading institution that empowers students to become responsible global citizens with strong ethical values and leadership qualities.',
    },
    {
      icon: HeartIcon,
      title: 'Our Values',
      description: 'Excellence, integrity, respect, and innovation form the cornerstone of our educational philosophy that guides every student.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden" ref={sectionRef}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(22, 59, 151) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#eef4ff] text-[#1447bb] rounded-full text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0e1f47] text-center mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Shaping the <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Future</span> of Education
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Since our establishment, SSR International School has been committed to providing
            world-class education that prepares students for the challenges of tomorrow.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className={`relative transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="relative">
              <img
                src="https://plus.unsplash.com/premium_photo-1661766673843-49bf0231d8ce?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wxfHx8ZW58MHx8fHx8"
                alt="Students Learning"
                className="rounded-3xl shadow-2xl w-full h-[400px] object-cover hover:scale-[1.02] transition-transform duration-300"
              />

              {/* Floating Card */}
              <div className={`absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-6 max-w-xs transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#daab2c] to-[#a6791b] flex items-center justify-center text-white">
                    <AwardIcon />
                  </div>
                  <div>
                    <p className="font-bold text-[#0e1f47]">CBSE Certified</p>
                    <p className="text-sm text-gray-500">Quality Education</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Recognized curriculum following CBSE guidelines with modern teaching methods.
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-[#daab2c]/20 to-[#a6791b]/20 rounded-3xl -z-10" />
            </div>
          </div>

          {/* Content Side */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <h3 className="text-3xl font-bold text-[#0e1f47] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              A Legacy of Excellence in Education
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              SSR International School, located in the scenic surroundings of Anuppur, Madhya Pradesh,
              stands as a beacon of quality education. Our institution is dedicated to nurturing young
              minds from Nursery to Grade 8, providing them with a strong foundation for academic success
              and personal growth.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              With experienced faculty, state-of-the-art infrastructure, and a student-centric approach,
              we ensure every child receives personalized attention and holistic development opportunities.
              Our curriculum blends academic rigor with extracurricular activities to shape well-rounded individuals.
            </p>

            {/* Values Cards */}
            <div className="space-y-4">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={`flex items-start gap-4 p-4 rounded-xl bg-white shadow-lg hover:shadow-xl hover:translate-x-2 transition-all duration-300 group cursor-pointer ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1447bb] to-[#0e1f47] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform text-white">
                    <value.icon />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0e1f47] mb-1">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Principal's Message */}
        <div className={`mt-20 bg-white/70 backdrop-blur-xl border border-white/20 shadow-xl rounded-3xl p-8 md:p-12 relative overflow-hidden transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#daab2c]/10 to-transparent rounded-full -mr-32 -mt-32" />
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="shrink-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[#1447bb] to-[#0e1f47] flex items-center justify-center text-white">
                  <span className="text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>PM</span>
                </div>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#0e1f47] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Principal's Message
                </h4>
                <p className="text-gray-600 italic leading-relaxed mb-4">
                  "At SSR International School, we believe every child is unique and capable of achieving greatness.
                  Our dedicated team of educators works tirelessly to create an environment where curiosity thrives,
                  creativity flourishes, and character is built. We invite you to be a part of our journey in shaping
                  the leaders of tomorrow."
                </p>
                <p className="font-semibold text-[#0e1f47]">
                  - Principal, SSR International School
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
