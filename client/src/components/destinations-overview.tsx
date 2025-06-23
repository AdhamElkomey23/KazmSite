export function DestinationsOverview() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-solei-navy mb-6">
            Two Worlds, One Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the contrasts that make Egypt extraordinary – from Mediterranean luxury to desert mystique
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* North Coast Preview */}
          <div className="group cursor-pointer" onClick={() => scrollToSection('north-coast')}>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl h-96 mb-6">
              {/* Luxurious beach resort with turquoise waters and white sand */}
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="North Coast luxury beach resort" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solei-navy/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-serif font-bold mb-2">North Coast</h3>
                <p className="text-white/90">Mediterranean Luxury</p>
              </div>
            </div>
            <h4 className="text-xl font-semibold text-solei-navy mb-3">Coastal Paradise</h4>
            <p className="text-gray-600 leading-relaxed">
              Pristine beaches, crystal-clear waters, and world-class resorts await you on Egypt's Mediterranean coastline.
            </p>
          </div>
          
          {/* Siwa Preview */}
          <div className="group cursor-pointer" onClick={() => scrollToSection('siwa')}>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl h-96 mb-6">
              {/* Siwa oasis with palm trees and traditional architecture */}
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Siwa oasis with palm trees" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solei-teal/70 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-serif font-bold mb-2">Siwa Oasis</h3>
                <p className="text-white/90">Desert Mystique</p>
              </div>
            </div>
            <h4 className="text-xl font-semibold text-solei-navy mb-3">Ancient Wonder</h4>
            <p className="text-gray-600 leading-relaxed">
              Journey into the heart of the Western Desert to discover ancient traditions, healing springs, and timeless beauty.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
