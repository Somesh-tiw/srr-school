import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import SmartClassrooms from './components/SmartClassrooms';
import HostelFacilities from './components/HostelFacilities';
import SportsAcademy from './components/SportsAcademy';
import AcademicPrograms from './components/AcademicPrograms';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import AdmissionForm from './components/AdmissionForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <SmartClassrooms />
        <HostelFacilities />
        <SportsAcademy />
        <AcademicPrograms />
        <Gallery />
        <Testimonials />
        <AdmissionForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}

export default App;
