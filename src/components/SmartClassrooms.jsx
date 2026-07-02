import { useEffect, useRef, useState } from 'react';

const MonitorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="3" rx="2" />
    <line x1="8" x2="16" y1="21" y2="21" />
    <line x1="12" x2="12" y1="17" y2="21" />
  </svg>
);

const WifiIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 13a10 10 0 0 1 14 0" />
    <path d="M8.5 16.5a5 5 0 0 1 7 0" />
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <line x1="12" x2="12.01" y1="20" y2="20" />
  </svg>
);

const PresentationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3h18" />
    <path d="M5 3v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3" />
    <path d="m8 11 3 3-3 3" />
    <path d="M13 17h3" />
  </svg>
);

const VideoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 8-6 4 6 4V8Z" />
    <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
  </svg>
);

const BookOpenCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 7v14" />
    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7a2 2 0 0 1 2 2 2 2 0 0 1 2-2h7a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H3z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const SmartClassrooms = () => {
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

  const features = [
    { icon: MonitorIcon, title: 'Interactive Smart Boards', description: 'Feature-rich interactive displays for engaging lessons' },
    { icon: WifiIcon, title: 'High-Speed Internet', description: 'Seamless connectivity for online learning resources' },
    { icon: PresentationIcon, title: 'Multimedia Presentations', description: 'Visual learning through audio-visual content' },
    { icon: VideoIcon, title: 'Video Conferencing', description: 'Virtual classrooms for remote learning' },
  ];

  const images = [
    { url: 'https://images.unsplash.com/photo-1623076189461-f7706b741c04?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Digital Learning' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9kFK-C6tLXgDS-R6lX5HAJ1kVJEQjTRZiVl7XWBdga8x1I-MnrBTXusw&s=10', title: 'Interactive Sessions' },
    { url: 'https://gymgear.com/cdn/shop/files/Gym_Design_3.webp?v=1756991718&width=3840', title: 'Modern Equipment' },
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-50 relative overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#eef4ff] text-[#1447bb] rounded-full text-sm font-medium mb-4">
            Smart Learning
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0e1f47] text-center mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Modern <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Smart Classrooms</span>
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Experience the future of education with our technology-enabled learning spaces
            designed to make every lesson interactive and engaging.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className={`relative transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="grid grid-cols-2 gap-4">
              {images.map((img, index) => (
                <div
                  key={img.title}
                  className={`${index === 0 ? 'col-span-2' : ''} overflow-hidden rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500`}
                >
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-48 md:h-64 object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Floating Badge */}
            <div className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-full px-6 py-3 shadow-xl flex items-center gap-3 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="text-[#c9991d]">
                <BookOpenCheckIcon />
              </div>
              <span className="font-semibold text-[#0e1f47]">Technology-Enabled Learning</span>
            </div>
          </div>

          {/* Features */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <h3 className="text-3xl font-bold text-[#0e1f47] mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Where Technology Meets Education
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our smart classrooms are equipped with cutting-edge technology to create an
              immersive learning environment. Students experience concepts come to life
              through interactive presentations, 3D models, and digital resources.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`bg-white rounded-xl p-5 shadow-lg hover:shadow-xl hover:scale-[1.02] hover:translate-x-1 transition-all duration-300 group cursor-pointer ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1447bb] to-[#0e1f47] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform text-white">
                      <feature.icon />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0e1f47] mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 mt-8 text-base font-semibold text-white bg-gradient-to-r from-[#1447bb] to-[#0e1f47] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Schedule a Classroom Visit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartClassrooms;
