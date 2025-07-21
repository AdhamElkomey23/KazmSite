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
            <h3 className="text-4xl font-serif font-bold text-solei-navy mb-6">Desert Mystique</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Immerse yourself in the timeless beauty and ancient wisdom of the Western Desert
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="space-y-8">
              {/* Siwa's famous salt lakes */}
              <img 
                src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Siwa salt lakes" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
              {/* Traditional Siwan architecture */}
              <img 
                src="https://images.unsplash.com/photo-1569165003085-e8a1066f1cb8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500" 
                alt="Traditional Siwan buildings" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
            </div>
            <div className="space-y-8">
              {/* Desert landscape with sand dunes */}
              <img 
                src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500" 
                alt="Desert sand dunes" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
              {/* Oasis palms and natural springs */}
              <img 
                src="https://images.unsplash.com/photo-1542401886-65d6c61db217?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Oasis palms and springs" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
            </div>
            <div className="space-y-8">
              {/* Starry night sky over desert */}
              <img 
                src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Starry desert night sky" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
              {/* Traditional crafts and culture */}
              <img 
                src="https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500" 
                alt="Traditional crafts" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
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
