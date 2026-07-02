import { useEffect, useRef, useState } from 'react';

const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const HeartHandshakeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.7A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.3c0 2.49 1.51 4.24 3 5.7l7 7Z" />
    <path d="M12 5.5v3m0 0v3m0-3h3m-3 0H9" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  </svg>
);

const UtensilsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
    <path d="M7 2v20" />
    <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
  </svg>
);

const BedDoubleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 4v16" />
    <path d="M2 8h18a2 2 0 0 1 2 2v10" />
    <path d="M2 17h20" />
    <path d="M6 8v9" />
  </svg>
);

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const HostelFacilities = () => {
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

  const facilities = [
    {
      icon: UsersIcon,
      title: 'Boys Hostel',
      description: 'Spacious, well-ventilated rooms with comfortable beds, study tables, and personal storage.',
      image: 'https://images.unsplash.com/photo-1694307771413-ab92ba77539b?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      icon: HeartHandshakeIcon,
      title: 'Girls Hostel',
      description: 'Safe and nurturing environment with dedicated wardens and 24/7 supervision.',
      image: 'https://plus.unsplash.com/premium_photo-1725443314762-f3feff2e7d68?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      icon: ShieldIcon,
      title: 'Enhanced Security',
      description: 'CCTV surveillance, biometric access, and trained security personnel ensuring complete safety.',
      image: 'https://hifisecurity.in/wp-content/uploads/2025/04/school-security-guard-services-1510913809-3459176.jpg',
    },
    {
      icon: UtensilsIcon,
      title: 'Nutritious Meals',
      description: 'Hygienic kitchen serving balanced, wholesome meals prepared with fresh ingredients.',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#daab2c]/20 text-[#c9991d] rounded-full text-sm font-medium mb-4">
            Home Away From Home
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0e1f47] text-center mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Hostel Facilities</span>
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Providing a safe, comfortable, and nurturing residential environment
            where students feel at home while pursuing their education.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {facilities.slice(0, 2).map((facility, index) => (
            <div
              key={facility.title}
              className={`relative group overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f47]/80 via-[#0e1f47]/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-[#daab2c]/20 backdrop-blur-sm flex items-center justify-center text-[#daab2c]">
                    <facility.icon />
                  </div>
                  <h3 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>{facility.title}</h3>
                </div>
                <p className="text-gray-200">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {facilities.slice(2).map((facility, index) => (
            <div
              key={facility.title}
              className={`flex gap-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${500 + index * 100}ms` }}
            >
              <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2 text-[#c9991d]">
                  <facility.icon />
                  <h4 className="font-bold text-[#0e1f47]">{facility.title}</h4>
                </div>
                <p className="text-sm text-gray-600">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Features List */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { icon: BedDoubleIcon, label: 'Comfortable Rooms' },
            { icon: UtensilsIcon, label: 'Hygienic Food' },
            { icon: ShieldIcon, label: '24/7 Security' },
            { icon: HomeIcon, label: 'Home-Like Care' },
          ].map((item, index) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center p-4 rounded-xl bg-gradient-to-b from-[#daab2c]/10 to-white shadow-lg hover:-translate-y-1 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#daab2c] to-[#a6791b] flex items-center justify-center mb-3 text-white">
                <item.icon />
              </div>
              <span className="text-sm font-medium text-[#0e1f47]">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HostelFacilities;
