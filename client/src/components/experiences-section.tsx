import { SimpleVideo } from './simple-video';

export function ExperiencesSection() {
  return (
    <section id="experiences" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-solei-navy mb-4 sm:mb-6">
            Curated Experiences
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Discover Egypt's wonders through carefully crafted experiences that blend luxury, adventure, and cultural immersion
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="group">
            <div className="relative overflow-hidden rounded-xl mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64">
              {/* Underwater Red Sea diving scene */}
              <img 
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Red Sea diving experience" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solei-navy/70 to-transparent"></div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold">Red Sea</div>
                <div className="text-xs sm:text-sm">Diving</div>
              </div>
            </div>
            <h4 className="font-semibold text-solei-navy mb-2 text-sm sm:text-base">Healing & Wellness in Siwa</h4>
            <p className="text-gray-600 text-xs sm:text-sm">Hot springs, salt lakes, meditation, and holistic therapies.</p>
          </div>

          <div className="group">
            <div className="relative overflow-hidden rounded-xl mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64">
              {/* Old Town Shali Fortress Video */}
              <SimpleVideo
                src="/attached_assets/Old Town- Shali Fortress _1751636630449.mp4"
                fallbackImage="https://images.unsplash.com/photo-1539650116574-75c0c6d73f6d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solei-teal/70 to-transparent"></div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold">Pyramids</div>
                <div className="text-xs sm:text-sm">Private Tour</div>
              </div>
            </div>
            <h4 className="font-semibold text-solei-navy mb-2 text-sm sm:text-base">North Coast Luxury Resorts</h4>
            <p className="text-gray-600 text-xs sm:text-sm">Exclusive stays in Marassi, Almaza Bay, and Sidi Abdelrahman.</p>
          </div>

          <div className="group">
            <div className="relative overflow-hidden rounded-xl mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64">
              {/* Temple of Karnak */}
              <img 
                src="https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Temple of Karnak" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solei-gold/70 to-transparent"></div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold">Temples</div>
                <div className="text-xs sm:text-sm">Historical</div>
              </div>
            </div>
            <h4 className="font-semibold text-solei-navy mb-2 text-sm sm:text-base">Family-Friendly Holidays</h4>
            <p className="text-gray-600 text-xs sm:text-sm">Safe beach resorts, kid-friendly pools, and gentle desert adventures.</p>
          </div>

          <div className="group">
            <div className="relative overflow-hidden rounded-xl mb-3 sm:mb-4 h-48 sm:h-56 lg:h-64">
              {/* Nile River cruise */}
              <img 
                src="https://images.unsplash.com/photo-1545558014-8692077e9b5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Nile River cruise" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-solei-coral/70 to-transparent"></div>
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold">Nile</div>
                <div className="text-xs sm:text-sm">Cruise</div>
              </div>
            </div>
            <h4 className="font-semibold text-solei-navy mb-2 text-sm sm:text-base">Adventure & Sports</h4>
            <p className="text-gray-600 text-xs sm:text-sm">Horse riding, sandboarding, kitesurfing, and hiking trails.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
