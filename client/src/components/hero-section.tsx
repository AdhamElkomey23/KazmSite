export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const smoothScrollToNext = () => {
    const currentPosition = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const targetPosition = windowHeight;
    
    const distance = targetPosition - currentPosition;
    const duration = 1200; // 1.2 seconds for gentle scroll
    const startTime = performance.now();
    
    const easeInOutQuad = (t: number) => {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    };
    
    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = easeInOutQuad(progress);
      
      window.scrollTo(0, currentPosition + distance * easeProgress);
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };
    
    requestAnimationFrame(animateScroll);
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Hero background - using stunning panoramic view of Egyptian coastline */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
        }}
      />
      
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative z-10 h-full flex items-center justify-center text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Discover Egypt's
            <span className="text-solei-gold"> Hidden Treasures</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            From the pristine beaches of the North Coast to the mystical oasis of Siwa, 
            embark on an unforgettable journey through Egypt's most enchanting destinations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('north-coast')}
              className="bg-solei-gold text-solei-navy px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105"
            >
              Start Your Journey
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-solei-navy transition-all duration-300">
              Watch Our Story
            </button>
          </div>
        </div>
      </div>
      
      <button 
        onClick={smoothScrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce hover:text-solei-gold transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-solei-gold/50 rounded-full p-2"
        aria-label="Scroll to destinations section"
      >
        <i className="fas fa-chevron-down text-2xl"></i>
      </button>
    </section>
  );
}
