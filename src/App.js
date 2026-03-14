
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Projects from './components/Projects';
import WhyUs from './components/WhyUs';
import NRI from './components/NRI';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { FaWhatsapp } from 'react-icons/fa';

function App() {
  return (
    <div className="font-sans bg-primary-950 antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Projects />
      <WhyUs />
      <NRI />
      <Testimonials />
      <Location />
      <Contact />
      <FAQ />
      <Footer />

      {/* Sticky WhatsApp FAB */}
      <a
        href="https://wa.me/916384444700?text=Hi%2C%20I%27m%20interested%20in%20Pressana%20Infra%20plots.%20Please%20share%20details."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#1ebe5e] rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 sm:hover:scale-110 transition-all duration-300 animate-float"
      >
        <FaWhatsapp className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}

export default App;
