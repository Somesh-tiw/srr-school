import { useEffect, useRef, useState } from 'react';

const CameraIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="6 3 20 12 6 21 6 3" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const Gallery = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState();
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);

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

  // Auto-slide for main slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.slice(0, 5).length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'campus', label: 'Campus' },
    { id: 'events', label: 'Events' },
    { id: 'activities', label: 'Activities' },
  ];

  const galleryImages = [
    { url: 'https://as1.ftcdn.net/v2/jpg/02/87/86/40/1000_F_287864077_h7rb0RPsGLIdjSCOIET45VfXzgZ5NOLu.jpg', category: 'campus', title: 'School Building' },
    { url: 'https://as2.ftcdn.net/v2/jpg/06/50/44/97/1000_F_650449724_vyfdvwmH4fSxV7kU3GU3J1SAw6DfsIq6.jpg', category: 'campus', title: 'Modern Classroom' },
    { url: 'https://as2.ftcdn.net/v2/jpg/04/30/86/35/1000_F_430863522_AudfrwyxvdUK1S29bCaQdgG9nEFTbPTb.jpg', category: 'campus', title: 'School Campus' },
    { url: 'https://as1.ftcdn.net/v2/jpg/19/02/11/46/1000_F_1902114662_SXLdySx1QVmYRbMKrvstflBV6aBFCY0x.jpg', category: 'activities', title: 'Students Learning' },
    { url: 'https://as2.ftcdn.net/v2/jpg/01/35/80/47/1000_F_135804755_CQ3tItMmnPj99pk2YB4ZQfBJO1UFLB6O.jpg', category: 'events', title: 'School Event' },
    { url: 'https://images.unsplash.com/photo-1643199121319-b3b5695e4acb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', category: 'campus', title: 'Smart Board' },
    { url: 'https://as1.ftcdn.net/v2/jpg/16/30/98/66/1000_F_1630986643_Xqk3wExVR4y8hR5CIsteM6S0iA3SUrzO.jpg', category: 'campus', title: 'School Ground' },
    { url: 'https://as2.ftcdn.net/v2/jpg/06/84/68/61/1000_F_684686189_GznI8toSrtFRkRtvJCYZOxm9wbcXlgcC.jpg', category: 'events', title: 'Annual Day' },
    { url: 'https://as1.ftcdn.net/v2/jpg/17/92/36/98/1000_F_1792369892_v8wVEzUsZVIe2wut2mq8pUYbqo6uJSzd.jpg', category: 'activities', title: 'Sports Day' },
    { url: 'https://as2.ftcdn.net/v2/jpg/07/51/22/61/1000_F_751226130_MwqEaikFmt7gdneNdGIJa1P6UAkyCr0A.jpg', category: 'campus', title: 'School Security' },
    { url: 'https://as2.ftcdn.net/v2/jpg/04/91/71/61/1000_F_491716127_d5QUgNYH0BOyENb1HcN1xlvnT2s9kcWK.jpg', category: 'activities', title: 'Science Lab' },
    { url: 'https://as1.ftcdn.net/v2/jpg/06/56/22/86/1000_F_656228692_Y7xu1TjwsQoQmj56Tfdac3WrppBoLx8o.jpg', category: 'campus', title: 'Library' },
  ];

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const sliderImages = galleryImages.slice(0, 5);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-gray-50 relative overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 bg-[#eef4ff] text-[#1447bb] rounded-full text-sm font-medium mb-4">
            Photo Gallery
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0e1f47] text-center mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our School <span className="bg-gradient-to-r from-[#daab2c] via-[#c9991d] to-[#a6791b] bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
            Explore moments of learning, celebration, and achievements captured
            throughout the year at SSR International School.
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-[#1447bb] to-[#0e1f47] text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-[#eef4ff] hover:text-[#1447bb]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Main Slider */}
        <div className={`mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative rounded-3xl overflow-hidden aspect-video">
            {sliderImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  currentSlide === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1f47]/70 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-6 left-6 text-white transform translate-y-10 hover:translate-y-0 transition-transform">
                  <h3 className="text-xl font-bold">{image.title}</h3>
                </div>
              </div>
            ))}

            {/* Slider Controls */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#eef4ff] transition-colors"
            >
              <ChevronLeftIcon />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % sliderImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-[#eef4ff] transition-colors"
            >
              <ChevronRightIcon />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {sliderImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index ? 'bg-[#daab2c]' : 'bg-white/50 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          {filteredImages.map((image, index) => (
            <div
              key={`${image.url}-${index}`}
              className={`relative aspect-square rounded-2xl overflow-hidden cursor-pointer group hover:scale-105 transition-transform duration-300 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#0e1f47]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <CameraIcon className="text-white" />
              </div>
              <div className="absolute bottom-2 left-2 right-2 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {image.title}
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-[#1447bb] to-[#0e1f47] rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
            <PlayIcon />
            <span className="ml-2">Watch School Tour Video</span>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[80vh] animate-scale-in">
            <img
              src={selectedImage}
              alt="Gallery Image"
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white text-[#0e1f47] flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <XIcon />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
