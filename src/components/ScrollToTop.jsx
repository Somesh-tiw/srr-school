import { useState, useEffect } from 'react';

const ChevronUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m18 15-6-6-6 6" />
  </svg>
);

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-gradient-to-br from-[#1447bb] to-[#0e1f47] flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all cursor-pointer group"
    >
      <span className="text-white">
        <ChevronUpIcon />
      </span>

      {/* Tooltip */}
      <div className="absolute left-full ml-3 px-3 py-2 bg-white rounded-lg shadow-lg text-xs text-gray-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Back to Top
      </div>
    </button>
  );
};

export default ScrollToTop;
