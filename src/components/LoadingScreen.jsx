const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#0e1f47] via-[#163d97] to-[#1859e0]">
      <div className="relative animate-pulse">
        <div className="w-32 h-32 mb-8 relative">
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#daab2c] border-r-[#c9991d] animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-[#daab2c] border-l-[#c9991d] animate-spin" style={{ animationDirection: 'reverse', animationDuration: '3s' }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-bold text-[#daab2c]" style={{ fontFamily: 'Playfair Display, serif' }}>SSR</span>
          </div>
        </div>
      </div>

      <div className="text-center animate-fade-in" style={{ animation: 'fadeIn 0.5s ease forwards 0.5s', opacity: 0 }}>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
          SSR International School
        </h1>
        <p className="text-[#daab2c] text-lg">Nurturing Young Minds</p>
      </div>

      <div className="h-1 bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#daab2c] rounded-full mt-8 animate-expand-width" style={{ animation: 'expandWidth 1.5s ease forwards 0.8s', width: 0 }}></div>

      <p className="mt-4 text-gray-400 text-sm animate-fade-in" style={{ animation: 'fadeIn 0.5s ease forwards 1.2s', opacity: 0 }}>
        Loading excellence...
      </p>
    </div>
  );
};

export default LoadingScreen;
