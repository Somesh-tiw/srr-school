import { useEffect, useState } from 'react';

const MessageCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);

const WhatsAppButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <a
      href="https://wa.me/917300096033?text=Hello!%20I%20would%20like%20to%20know%20more%20about%20SSR%20International%20School%20admissions."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all cursor-pointer group animate-bounce-in"
    >
      {/* Pulse Effect */}
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />

      {/* WhatsApp Icon */}
      <span className="text-white">
        <MessageCircleIcon />
      </span>

      {/* Tooltip */}
      <div className="absolute right-full mr-3 px-4 py-2 bg-white rounded-lg shadow-lg text-sm text-gray-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us!
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-2 h-2 bg-white rotate-45" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
