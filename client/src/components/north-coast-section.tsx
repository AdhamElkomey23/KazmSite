export function NorthCoastSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 150; // Positive offset scrolls down to show the full form
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition + offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="north-coast" className="relative min-h-screen bg-solei-navy">
      {/* North Coast Hero */}
      <div className="relative h-screen overflow-hidden">
        {/* Aerial view of North Coast beaches with crystal blue waters */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{
            backgroundImage: `url('/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp')`
          }}
        />
        <div className="absolute inset-0 bg-solei-navy/40"></div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                North Coast
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.4)' }}>
                Where the Mediterranean meets Egyptian hospitality. Discover pristine beaches, 
                luxury resorts, and the perfect blend of relaxation and adventure.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  <i className="fas fa-umbrella-beach mr-2"></i>Luxury Resorts
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  <i className="fas fa-water mr-2"></i>Crystal Waters
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  <i className="fas fa-cocktail mr-2"></i>Beach Clubs
                </span>
              </div>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-solei-coral text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-red-500 transition-all duration-300 transform hover:scale-105"
              >
                Plan Your Escape to the Sea
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* North Coast Gallery */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-serif font-bold text-solei-navy mb-6">Where Egypt's Sea Meets Serenity</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the North Coast — pristine beaches, world-class resorts, vibrant culture, and Mediterranean elegance redefined.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-8 mb-16">
            {/* Card 1 - Pristine Beaches */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-pristine-beaches">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/Pristine Beaches_1758262774773.jpg" 
                  alt="Pristine beaches with white sand and turquoise waters" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Dip Your Toes In
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Pristine Beaches</h4>
                <p className="text-gray-700 leading-relaxed">White sands and turquoise waters stretching for miles.</p>
              </div>
            </div>

            {/* Card 2 - Golf & Leisure */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-golf-leisure">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=450" 
                  alt="Golf course overlooking the Mediterranean sea" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Swing Into Relaxation
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Golf & Leisure</h4>
                <p className="text-gray-700 leading-relaxed">Championship courses overlooking the sea.</p>
              </div>
            </div>

            {/* Card 3 - Family-Friendly Escapes */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-family-friendly">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/family-friendly_1758262774772.jpg" 
                  alt="Family-friendly beach experience with children" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Make Memories Together
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Family-Friendly Escapes</h4>
                <p className="text-gray-700 leading-relaxed">Resorts with kids' clubs, pools, and safe beaches.</p>
              </div>
            </div>

            {/* Card 4 - Shopping & Boutiques */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-shopping-boutiques">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=450" 
                  alt="Luxury shopping boutiques and designer stores" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Shop the Local Way
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Shopping & Boutiques</h4>
                <p className="text-gray-700 leading-relaxed">Designer stores and curated local brands.</p>
              </div>
            </div>

            {/* Card 5 - Cultural Heritage */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-cultural-heritage">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/ El Alamein's WWII _1758262774770.jpg" 
                  alt="El Alamein WWII memorial and museum" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Walk Through Time
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Cultural Heritage</h4>
                <p className="text-gray-700 leading-relaxed">Explore El Alamein's WWII history and museums.</p>
              </div>
            </div>

            {/* Card 6 - Water Sports */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-water-sports">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/water sports_1758262774773.jpg" 
                  alt="Water sports activities - kitesurfing and sailing" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Ride the Waves
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Water Sports</h4>
                <p className="text-gray-700 leading-relaxed">Kitesurfing, jet skiing, and sailing adventures.</p>
              </div>
            </div>
          </div>

          {/* North Coast Features */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-solei-turquoise/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-star text-solei-turquoise text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">5-Star Resorts</h4>
              <p className="text-gray-600">Wake Up in a Suite Steps from the Shoreline</p>
            </div>
            <div className="text-center">
              <div className="bg-solei-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-swimmer text-solei-coral text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">Water Activities</h4>
              <p className="text-gray-600">Dive, snorkel, and sail the Mediterranean.</p>
            </div>
            <div className="text-center">
              <div className="bg-solei-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-utensils text-solei-gold text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">Gourmet Dining</h4>
              <p className="text-gray-600">Flavours as Memorable as the Sunsets</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
