const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect width="20" height="20" x="2" y="2" rx="5" />
    <circle cx="12" cy="12" r="4" />
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.085 -1.123 -2.543 -1.33 -4.005 -1.003c-1.462 .327 -2.652 1.319 -3.282 2.641c-.44 .98 -.459 2.015 -.37 2.98c-2.75 -.26 -5.21 -1.39 -7.343 -3.333c-.465 .64 -.565 1.44 -.32 2.39c.145 .546 .454 1.093 .9 1.533c-.477 -.065 -1 -.23 -1.4 -.48l-.1 .13c.1 .86 .621 1.64 1.336 2.134c.44 .24 .896 .36 1.35 .447c-.34 .114 -.68 .2 -1.03 .22c-.09 .01 -.18 0 -.27 -.02c.272 1.017 .994 1.808 1.964 2.125c-.85 .578 -1.88 .92 -2.94 .92c-.175 -.01 -.358 -.02 -.533 -.02c.923 .617 2.04 .96 3.2 .96c4 0 6.18 -2.14 7.32 -4.3c.96 -1.83 1.1 -3.837 .72 -5.407c.94 -.6 1.69 -1.47 2.23 -2.49"/>
  </svg>
);

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Academics', href: '#academics' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Admissions', href: '#admission' },
    { name: 'Contact', href: '#contact' },
  ];

  const facilities = ['Smart Classrooms', 'Hostel Facilities', 'Sports Academy', 'Science Labs', 'Library', 'Computer Lab'];

  const socialItems = [
    { icon: FacebookIcon, href: 'https://www.facebook.com/61583994189721' },
    { icon: InstagramIcon, href: '#' },
    { icon: YoutubeIcon, href: '#' },
    { icon: TwitterIcon, href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0e1f47] via-[#163d97] to-[#1859e0] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* School Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#daab2c] to-[#a6791b] flex items-center justify-center shadow-lg">
                <span className="text-[#0e1f47] text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>SSR</span>
              </div>
              <div>
                <h3 className="font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>SSR International</h3>
                <p className="text-[#daab2c] text-sm">Nurturing Young Minds</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              SSR International School is committed to providing world-class education
              from Nursery to Grade 8, with state-of-the-art facilities and experienced faculty.
            </p>
            <div className="flex gap-3">
              {socialItems.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#daab2c] transition-colors"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-[#daab2c] transition-colors group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      <ChevronRightIcon />
                    </span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities */}
          <div>
            <h4 className="font-bold text-lg mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Facilities</h4>
            <ul className="space-y-3">
              {facilities.map((facility) => (
                <li key={facility}>
                  <a
                    href="#facilities"
                    className="flex items-center gap-2 text-gray-400 hover:text-[#daab2c] transition-colors group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      <ChevronRightIcon />
                    </span>
                    <span>{facility}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-gray-400 hover:text-[#daab2c] transition-colors">
                  <span className="shrink-0 mt-1"><MapPinIcon /></span>
                  <span className="text-sm">Pyari No.1, Daikhal NH-43, Anuppur, Madhya Pradesh</span>
                </a>
              </li>
              <li>
                <a href="tel:+917300096033" className="flex items-center gap-3 text-gray-400 hover:text-[#daab2c] transition-colors">
                  <PhoneIcon />
                  <span>+91 7300096033</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@ssrinternational.info" className="flex items-center gap-3 text-gray-400 hover:text-[#daab2c] transition-colors">
                  <MailIcon />
                  <span>info@ssrinternational.info</span>
                </a>
              </li>
            </ul>

            <a
              href="#admission"
              className="mt-6 inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#0e1f47] bg-gradient-to-r from-[#daab2c] to-[#c9991d] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Apply for Admission
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2026 SSR International School. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-[#daab2c] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#daab2c] transition-colors">Terms of Service</a>
              <a href="#home" className="hover:text-[#daab2c] transition-colors">Back to Top</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
