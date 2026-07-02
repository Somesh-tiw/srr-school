import { useEffect, useRef, useState } from 'react';

const BabyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="6" r="4" />
    <path d="M12 10v8" />
    <circle cx="12" cy="18" r="2" />
    <path d="M8 14h8" />
  </svg>
);

const BookOpenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 7v14" />
    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7a2 2 0 0 1 2 2 2 2 0 0 1 2-2h7a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H3z" />
  </svg>
);

const BookMarkedIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    <path d="m12 6 3 2-3 2-3-2 3-2z" />
  </svg>
);

const SchoolIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4 6 8-4 8 4" />
    <path d="m18 6 8 4" />
    <path d="M18 10v4" />
    <path d="M14 10v4" />
    <path d="M10 10v4" />
    <path d="M6 10v4" />
    <path d="M4 10v11h16V10" />
  </svg>
);

const GraduationCapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const AcademicPrograms = () => {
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

  const programs = [
    { icon: BabyIcon, title: 'Nursery', age: '3-4 years', description: 'Foundation stage with play-based learning, developing motor skills and social interaction.', color: 'from-pink-400 to-pink-600' },
    { icon: BookOpenIcon, title: 'LKG', age: '4-5 years', description: 'Introduction to basic letters, numbers, and environmental awareness through activities.', color: 'from-purple-400 to-purple-600' },
    { icon: BookMarkedIcon, title: 'UKG', age: '5-6 years', description: 'Advanced pre-primary curriculum preparing for formal schooling with reading and writing.', color: 'from-blue-400 to-blue-600' },
    { icon: SchoolIcon, title: 'Primary Classes', age: 'Grade 1-5', description: 'Strong foundation in core subjects with emphasis on conceptual understanding and application.', color: 'from-green-400 to-green-600' },
    { icon: GraduationCapIcon, title: 'Middle School', age: 'Grade 6-8', description: 'Comprehensive curriculum fostering critical thinking, problem-solving, and subject depth.', color: 'from-orange-400 to-orange-600' },
    { icon: ArrowRightIcon, title: 'Grade 9 & Above', age: 'Coming Soon', description: 'Expanding horizons with senior secondary education and career-focused streams.', color: 'from-cyan-400 to-cyan-600' },
  ];

  return (
    <section id="academics" className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#eef4ff] text-[#1447bb] rounded-full text-sm font-medium mb-4">
            Academic Excellence
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0e1f47] text-center mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Academic Programs</span>
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            From foundational years to advanced learning, our comprehensive programs
            ensure holistic development at every stage.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`relative group cursor-pointer transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 h-full relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${program.color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 group-hover:opacity-20 transition-all duration-500`} />

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform text-white`}>
                  <program.icon />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold text-[#0e1f47]" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {program.title}
                    </h3>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                      {program.age}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {program.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${program.color} rounded-b-3xl opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-[#1447bb] to-[#0e1f47] rounded-2xl shadow-xl">
            <div className="text-white text-center sm:text-left">
              <h4 className="text-xl font-bold mb-1">Need Help Choosing the Right Program?</h4>
              <p className="text-gray-300 text-sm">Our admission counselors are ready to assist you.</p>
            </div>
            <a
              href="#admission"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#0e1f47] bg-gradient-to-r from-[#daab2c] to-[#c9991d] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 shrink-0"
            >
              Get Expert Guidance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademicPrograms;
