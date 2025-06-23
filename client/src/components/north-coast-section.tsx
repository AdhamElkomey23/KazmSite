export function NorthCoastSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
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
            backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
          }}
        />
        <div className="absolute inset-0 bg-solei-navy/40"></div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
                North Coast
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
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
                Explore North Coast
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* North Coast Gallery */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-serif font-bold text-solei-navy mb-6">Mediterranean Luxury</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience world-class amenities and stunning natural beauty along Egypt's premier coastline
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="space-y-8">
              {/* Luxury beach resort with infinity pool */}
              <img 
                src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Luxury beach resort infinity pool" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
              {/* Beachfront dining with Mediterranean cuisine */}
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500" 
                alt="Beachfront restaurant dining" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
            </div>
            <div className="space-y-8">
              {/* North Coast pristine beach with clear blue water */}
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500" 
                alt="North Coast pristine beach" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
              {/* Water sports and activities on the coast */}
              <img 
                src="https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Water sports activities" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
            </div>
            <div className="space-y-8">
              {/* Sunset view from North Coast resort */}
              <img 
                src="https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Sunset view from resort" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
              {/* Spa and wellness facilities */}
              <img 
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=500" 
                alt="Spa and wellness center" 
                className="w-full rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
              />
            </div>
          </div>

          {/* North Coast Features */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-solei-turquoise/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-star text-solei-turquoise text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">5-Star Resorts</h4>
              <p className="text-gray-600">Exclusive accommodations with world-class amenities and personalized service.</p>
            </div>
            <div className="text-center">
              <div className="bg-solei-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-swimmer text-solei-coral text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">Water Activities</h4>
              <p className="text-gray-600">Diving, snorkeling, sailing, and water sports in crystal-clear Mediterranean waters.</p>
            </div>
            <div className="text-center">
              <div className="bg-solei-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-utensils text-solei-gold text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold text-solei-navy mb-3">Gourmet Dining</h4>
              <p className="text-gray-600">Exquisite cuisine featuring fresh seafood and international flavors.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
