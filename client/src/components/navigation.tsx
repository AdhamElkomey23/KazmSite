import { useState, useEffect } from "react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/20 backdrop-blur-md' : 'bg-white/10 backdrop-blur-md'
    } border-b border-white/20`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-serif font-bold text-white cursor-pointer" 
                onClick={() => scrollToSection('home')}>
              Soléi
            </h1>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-solei-gold transition-colors duration-300 font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('north-coast')}
                className="text-white hover:text-solei-gold transition-colors duration-300 font-medium"
              >
                North Coast
              </button>
              <button 
                onClick={() => scrollToSection('siwa')}
                className="text-white hover:text-solei-gold transition-colors duration-300 font-medium"
              >
                Siwa Oasis
              </button>
              <button 
                onClick={() => scrollToSection('experiences')}
                className="text-white hover:text-solei-gold transition-colors duration-300 font-medium"
              >
                Experiences
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-solei-gold text-solei-navy px-6 py-2 rounded-full font-medium hover:bg-yellow-400 transition-colors duration-300"
              >
                Book Now
              </button>
            </div>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-solei-gold"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/10 backdrop-blur-md rounded-lg mt-2">
              <button 
                onClick={() => scrollToSection('home')}
                className="block text-white hover:text-solei-gold transition-colors duration-300 font-medium px-3 py-2 w-full text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('north-coast')}
                className="block text-white hover:text-solei-gold transition-colors duration-300 font-medium px-3 py-2 w-full text-left"
              >
                North Coast
              </button>
              <button 
                onClick={() => scrollToSection('siwa')}
                className="block text-white hover:text-solei-gold transition-colors duration-300 font-medium px-3 py-2 w-full text-left"
              >
                Siwa Oasis
              </button>
              <button 
                onClick={() => scrollToSection('experiences')}
                className="block text-white hover:text-solei-gold transition-colors duration-300 font-medium px-3 py-2 w-full text-left"
              >
                Experiences
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block bg-solei-gold text-solei-navy px-3 py-2 rounded-full font-medium hover:bg-yellow-400 transition-colors duration-300 w-full text-left"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
