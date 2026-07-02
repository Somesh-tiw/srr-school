import { useEffect, useRef, useState } from 'react';

const CircleDotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const DumbbellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6.5 6.5 11 11" />
    <path d="m6.5 17.5 11-11" />
    <circle cx="5" cy="5" r="2" />
    <circle cx="19" cy="19" r="2" />
    <circle cx="5" cy="19" r="2" />
    <circle cx="19" cy="5" r="2" />
  </svg>
);

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const TimerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="10" x2="14" y1="2" y2="2" />
    <line x1="12" x2="15" y1="14" y2="11" />
    <circle cx="12" cy="14" r="8" />
  </svg>
);

const SportsAcademy = () => {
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

  const sports = [
    { name: 'Cricket', image: 'https://images.unsplash.com/photo-1599982946086-eb42d9e14eb8?q=80&w=906&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', description: 'Professional cricket coaching with well-maintained pitches' },
    { name: 'Football', image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Full-size football ground for team practice and matches' },
    { name: 'Basketball', image: 'https://images.pexels.com/photos/3558073/pexels-photo-3558073.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Indoor and outdoor courts with experienced coaches' },
    { name: 'Volleyball', image: 'https://images.pexels.com/photos/3659661/pexels-photo-3659661.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Dedicated volleyball courts for recreational and competitive play' },
    { name: 'Badminton', image: 'https://images.unsplash.com/photo-1722087642932-9b070e9a066e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmFkbWludG9ufGVufDB8fDB8fHww', description: 'Indoor badminton courts with professional nets' },
    { name: 'Athletics', image: 'https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Track and field facilities for running and field events' },
  ];

  const bottomFeatures = [
    { icon: DumbbellIcon, label: 'Physical Training', desc: 'Certified trainers' },
    { icon: UsersIcon, label: 'Team Sports', desc: 'Inter-school competitions' },
    { icon: TimerIcon, label: 'Regular Practice', desc: 'Daily sports hour' },
    { icon: CircleDotIcon, label: 'Indoor Games', desc: 'Chess, carrom, table tennis' },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#0e1f47] relative overflow-hidden" ref={sectionRef}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#daab2c]/20 text-[#daab2c] rounded-full text-sm font-medium mb-4">
            Sports Excellence
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Sports Academy</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive sports facilities encouraging physical fitness, teamwork,
            and competitive spirit among students.
          </p>
        </div>

        {/* Sports Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {sports.map((sport, index) => (
            <div
              key={sport.name}
              className={`group cursor-pointer transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-square mb-3 hover:scale-105 transition-transform">
                <img
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f47]/90 via-[#0e1f47]/40 to-transparent group-hover:opacity-80 transition-opacity" />

                {/* Overlay */}
                <div className="absolute inset-0 flex items-end p-4">
                  <div>
                    <h3 className="font-bold text-white text-lg">{sport.name}</h3>
                    <p className="text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                      {sport.description}
                    </p>
                  </div>
                </div>

                {/* Icon Badge */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#daab2c]/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[#daab2c]">
                  <CircleDotIcon />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Features */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {bottomFeatures.map((item, index) => (
            <div
              key={item.label}
              className="text-center p-6 rounded-2xl bg-[#daab2c]/10 backdrop-blur-xl border border-[#daab2c]/30 hover:scale-105 transition-transform"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-[#daab2c] to-[#a6791b] flex items-center justify-center mb-3 text-white">
                <item.icon />
              </div>
              <h4 className="font-bold text-white mb-1">{item.label}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SportsAcademy;
