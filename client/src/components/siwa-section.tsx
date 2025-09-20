import { SimpleVideo } from './simple-video';

export function SiwaSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="siwa" className="relative min-h-screen" style={{ background: 'none' }}>
      {/* Siwa Hero */}
      <div className="relative h-screen overflow-hidden" style={{ background: '#0d4a4f' }}>
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          src="/attached_assets/siwa_1751042722081.mp4"
          style={{ 
            backgroundColor: '#0d4a4f',
            zIndex: 1
          }}
          onError={() => console.log('Direct video error: siwa')}
          onPlay={() => console.log('Direct video playing: siwa')}
        />
        <div className="absolute inset-0 bg-black/30" style={{ zIndex: 2 }}></div>
        
        <div className="relative h-full flex items-center" style={{ zIndex: 10 }}>
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
                Siwa Oasis
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                Step into a world untouched by time. Discover ancient traditions, healing springs, 
                and the mystical beauty of Egypt's most remote oasis.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  <i className="fas fa-leaf mr-2"></i>Natural Springs
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  <i className="fas fa-mosque mr-2"></i>Ancient Temples
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                  <i className="fas fa-mountain mr-2"></i>Desert Adventures
                </span>
              </div>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-solei-gold text-solei-navy px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105"
              >
                Uncover Egypt's Best-Kept Secret
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Siwa Gallery */}
      <div className="py-20 bg-solei-cream">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-serif font-bold text-solei-navy mb-6">Siwa Oasis: Egypt's Hidden Sanctuary</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A desert paradise where tradition, healing, and adventure meet under endless skies.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-8 mb-16">
            {/* Card 1 - Mountain of the Dead */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-mountain-dead">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/Mountain of the Dead _1758263739553.jpg" 
                  alt="Ancient tombs carved into rocky hillside - Mountain of the Dead" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Secrets in Stone
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Mountain of the Dead</h4>
                <p className="text-gray-700 leading-relaxed">Explore ancient tombs carved into a rocky hillside.</p>
              </div>
            </div>

            {/* Card 2 - Great Sand Sea Adventures */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-sand-sea-adventures">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/Great Sand Sea Adventures _1758263739553.jpg" 
                  alt="Golden sand dunes and desert adventures with oryx" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  "Nature Untamed
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Great Sand Sea Adventures</h4>
                <p className="text-gray-700 leading-relaxed">Ride over golden dunes with 4x4s or try sandboarding.</p>
              </div>
            </div>

            {/* Card 3 - Traditional Siwan Homes */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-traditional-homes">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/Traditional Siwan Homes _1758263739547.jpg" 
                  alt="Traditional mud-brick Siwan architecture and village life" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Streets of History
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Traditional Siwan Homes</h4>
                <p className="text-gray-700 leading-relaxed">Experience mud-brick architecture and timeless village life.</p>
              </div>
            </div>

            {/* Card 4 - Local Crafts & Markets */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-crafts-markets">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/Local Crafts & Markets_1758263739553.jpg" 
                  alt="Local crafts and markets with handwoven textiles and silver jewelry" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Treasures to Take
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Local Crafts & Markets</h4>
                <p className="text-gray-700 leading-relaxed">Handwoven textiles, silver jewellery, and olive products.</p>
              </div>
            </div>

            {/* Card 5 - Palm Groves & Olive Fields */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-palm-groves">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/Palm Groves & Olive Fields_1758263739552.jpg" 
                  alt="Lush palm groves and olive fields in Siwa oasis" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Into the Green
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Palm Groves & Olive Fields</h4>
                <p className="text-gray-700 leading-relaxed">Walk through lush gardens that sustain Siwan life.</p>
              </div>
            </div>

            {/* Card 6 - Festivals of Siwa */}
            <div className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300" data-testid="card-festivals-siwa">
              <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full">
                <img 
                  src="/attached_assets/Festivals of Siwa_1758263739553.jpeg" 
                  alt="Traditional Siwan festivals with music and dance celebrations" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-sm font-medium">
                  Colours of Culture
                </div>
              </div>
              <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
                <h4 className="text-2xl font-serif font-bold text-solei-navy mb-4">Festivals of Siwa</h4>
                <p className="text-gray-700 leading-relaxed">Celebrate the Date Harvest Festival with music and dance.</p>
              </div>
            </div>
          </div>

          {/* Siwa Features */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-solei-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-hot-tub text-solei-teal text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">Healing Springs</h4>
              <p className="text-gray-600">Therapeutic natural springs with mineral-rich waters known for their healing properties.</p>
            </div>
            <div className="text-center">
              <div className="bg-solei-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-landmark text-solei-gold text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">Ancient History</h4>
              <p className="text-gray-600">Explore the Oracle Temple where Alexander the Great sought divine guidance.</p>
            </div>
            <div className="text-center">
              <div className="bg-solei-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-campground text-solei-coral text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">Desert Camping</h4>
              <p className="text-gray-600">Unforgettable nights under the stars in the heart of the Western Desert.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
