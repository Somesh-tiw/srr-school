import { useEffect, useRef, useState } from 'react';

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect width="20" height="20" x="2" y="2" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.085 -1.123 -2.543 -1.33 -4.005 -1.003c-1.462 .327 -2.652 1.319 -3.282 2.641c-.44 .98 -.459 2.015 -.37 2.98c-2.75 -.26 -5.21 -1.39 -7.343 -3.333c-.465 .64 -.565 1.44 -.32 2.39c.145 .546 .454 1.093 .9 1.533c-.477 -.065 -1 -.23 -1.4 -.48l-.1 .13c.1 .86 .621 1.64 1.336 2.134c.44 .24 .896 .36 1.35 .447c-.34 .114 -.68 .2 -1.03 .22c-.09 .01 -.18 0 -.27 -.02c.272 1.017 .994 1.808 1.964 2.125c-.85 .578 -1.88 .92 -2.94 .92c-.175 -.01 -.358 -.02 -.533 -.02c.923 .617 2.04 .96 3.2 .96c4 0 6.18 -2.14 7.32 -4.3c.96 -1.83 1.1 -3.837 .72 -5.407c.94 -.6 1.69 -1.47 2.23 -2.49"/>
  </svg>
);

const Contact = () => {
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

  const contactInfo = [
    {
      icon: MapPinIcon,
      title: 'Visit Us',
      details: ['Pyari No.1, Daikhal NH-43', 'Anuppur, Madhya Pradesh', 'PIN - 484334'],
      action: null,
    },
    {
      icon: PhoneIcon,
      title: 'Call Us',
      details: ['+91 7300096033', '+91 79876XXXXX'],
      action: 'tel:+917300096033',
    },
    {
      icon: MailIcon,
      title: 'Email Us',
      details: ['info@ssrinternational.info', 'admissions@ssrinternational.info'],
      action: 'mailto:info@ssrinternational.info',
    },
    {
      icon: ClockIcon,
      title: 'Working Hours',
      details: ['Monday - Friday', '8:00 AM - 4:00 PM', 'Saturday: 8:00 AM - 1:00 PM'],
      action: null,
    },
  ];

  const socialLinks = [
    { icon: FacebookIcon, href: 'https://www.facebook.com/61583994189721', label: 'Facebook' },
    { icon: InstagramIcon, href: '#', label: 'Instagram' },
    { icon: YoutubeIcon, href: '#', label: 'YouTube' },
    { icon: TwitterIcon, href: '#', label: 'Twitter' },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-white relative overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#eef4ff] text-[#1447bb] rounded-full text-sm font-medium mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0e1f47] text-center mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Contact Us</span>
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Have questions or want to visit? We're here to help you discover
            what makes SSR International School the perfect choice for your child.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => (
            <div
              key={info.title}
              className={`bg-gray-50 rounded-2xl p-6 text-center group cursor-pointer transition-all duration-700 hover:-translate-y-2 hover:bg-[#eef4ff] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => info.action && window.open(info.action, '_blank')}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#1447bb] to-[#0e1f47] flex items-center justify-center group-hover:scale-110 transition-transform text-white">
                <info.icon />
              </div>
              <h3 className="text-lg font-bold text-[#0e1f47] mb-3">{info.title}</h3>
              {info.details.map((detail, i) => (
                <p key={i} className="text-gray-600 text-sm mb-1">{detail}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className={`grid lg:grid-cols-2 gap-8 items-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="rounded-3xl overflow-hidden shadow-xl h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.7274268814626!2d81.7536!3d23.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDA2JzAwLjAiTiA4McKwNDUnMTMuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SSR International School Location"
            />
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-[#0e1f47] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Plan Your Visit
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We welcome parents and students to visit our campus and experience
                the SSR International difference firsthand. Schedule a campus tour
                to see our facilities, meet our faculty, and learn more about our programs.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-[#0e1f47] mb-4">Follow Us On Social Media</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#1447bb] hover:to-[#0e1f47] hover:text-white text-gray-600 transition-all hover:scale-110 hover:-translate-y-1"
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+917300096033"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#1447bb] to-[#0e1f47] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <svg className="mr-2" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call Now
              </a>
              <a
                href="https://wa.me/917300096033"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-[#0e1f47] bg-gradient-to-r from-[#daab2c] to-[#c9991d] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
