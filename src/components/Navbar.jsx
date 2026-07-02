import { useState, useEffect } from 'react';

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const PhoneIcon = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Academics', href: '#academics' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div
        className={`hidden md:block bg-[#0e1f47] text-white text-sm py-2 transition-all duration-300 ${
          scrolled ? 'opacity-0 h-0 py-0 overflow-hidden' : 'opacity-100'
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+917300096033" className="flex items-center gap-2 hover:text-[#daab2c] transition-colors">
              <PhoneIcon />
              <span>+91 7300096033</span>
            </a>
            <a href="mailto:info@ssrinternational.info" className="flex items-center gap-2 hover:text-[#daab2c] transition-colors">
              <MailIcon />
              <span>info@ssrinternational.info</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#daab2c] font-medium">Admissions Open 2026-27</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg py-3' : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative hover:scale-105 transition-transform">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-[#daab2c] to-[#a6791b] flex items-center justify-center shadow-lg">
                  <span className="text-[#0e1f47] text-xl md:text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>SSR</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#0e1f47] rounded-full flex items-center justify-center">
                  <span className="text-[#daab2c] text-xs font-bold">IS</span>
                </div>
              </div>
              <div className="hidden md:block">
                <h1 className={`text-xl font-bold transition-colors ${scrolled ? 'text-[#0e1f47]' : 'text-white'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
                  SSR International
                </h1>
                <p className={`text-xs transition-colors ${scrolled ? 'text-gray-600' : 'text-gray-200'}`}>
                  Nurturing Young Minds
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-medium relative group transition-colors ${
                    scrolled ? 'text-[#0e1f47] hover:text-[#c9991d]' : 'text-white hover:text-[#daab2c]'
                  }`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#daab2c] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <a
                href="#admission"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#0e1f47] bg-gradient-to-r from-[#daab2c] to-[#c9991d] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Apply Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-[#0e1f47] hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white shadow-xl mt-4 rounded-xl mx-4 overflow-hidden animate-fade-in">
            <div className="p-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-[#0e1f47] hover:bg-[#eef4ff] rounded-lg font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#admission"
                onClick={() => setIsOpen(false)}
                className="block"
              >
                <span className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#1447bb] to-[#0e1f47] rounded-full w-full text-center">
                  Apply Now
                </span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
