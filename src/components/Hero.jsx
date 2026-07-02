const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#daab2c]">
    <path d="m7 15 5 5 5-5" />
    <path d="m7 9 5 5 5-5" />
  </svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const Hero = () => {
  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/8363402/pexels-photo-8363402.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="School Building"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1f47]/95 via-[#163d97]/85 to-[#1859e0]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f47]/50 via-transparent to-transparent" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#daab2c]/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#daab2c]/20 backdrop-blur-sm border border-[#daab2c]/30 text-[#daab2c] mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#daab2c] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#daab2c]"></span>
              </span>
              <span className="text-sm font-medium">Admissions Open for 2026-27</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              Welcome to
              <span className="block mt-2 animate-text-shine">SSR International</span>
              <span className="block text-3xl md:text-4xl lg:text-5xl text-[#daab2c] mt-2">School</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
              Nurturing young minds with world-class education from Nursery to Grade 8.
              Building tomorrow's leaders today with excellence, innovation, and values.
            </p>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-gray-300">
                <MapPinIcon />
                <span>Anuppur, Madhya Pradesh</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <PhoneIcon />
                <span>+91 7300096033</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#admission"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#0e1f47] bg-gradient-to-r from-[#daab2c] to-[#c9991d] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <CalendarIcon />
                <span className="ml-2">Apply for Admission</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-transparent border-2 border-white rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Book Campus Visit
              </a>
            </div>
          </div>

          {/* Right Side - Stats Card */}
          <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative animate-float-slow">
              <div className="bg-white/70 backdrop-blur-xl border border-white/20 shadow-xl rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: '15+', label: 'Years of Excellence' },
                    { value: '2000+', label: 'Happy Students' },
                    { value: '50+', label: 'Expert Faculty' },
                    { value: '100%', label: 'Result Oriented' },
                  ].map((stat, index) => (
                    <div
                      key={stat.label}
                      className="text-center p-4 rounded-2xl bg-gradient-to-br from-[#0e1f47]/50 to-[#163d97]/50"
                    >
                      <p className="text-4xl font-bold text-[#daab2c] mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {stat.value}
                      </p>
                      <p className="text-sm text-gray-300">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Recognition Badge */}
                <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#daab2c]/20 to-[#c9991d]/20 border border-[#daab2c]/30 text-center">
                  <p className="text-[#daab2c] font-medium">
                    Recognized by CBSE Board
                  </p>
                </div>
              </div>

              {/* Floating Element */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-[#daab2c] to-[#a6791b] rounded-2xl shadow-lg flex items-center justify-center animate-pulse">
                <span className="text-3xl">🎓</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white cursor-pointer group"
      >
        <div className="flex flex-col items-center animate-bounce">
          <span className="text-sm text-gray-300 mb-2 group-hover:text-[#daab2c] transition-colors">
            Scroll Down
          </span>
          <ChevronDownIcon />
        </div>
      </button>
    </section>
  );
};

export default Hero;
