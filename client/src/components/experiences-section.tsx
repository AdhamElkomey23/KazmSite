export function ExperiencesSection() {
  return (
    <section id="experiences" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-solei-navy mb-4 sm:mb-6">
            The Soléi Signature
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto px-4">
            Three ecolodges. One philosophy of timeless luxury, sustainability, and place-rooted beauty.
          </p>
        </div>

        {/* Grid layout: left (normal), middle (2x width), right (normal) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          
          {/* Left Block - Soléi Salt Sanctuary */}
          <button 
            type="button" 
            className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl focus-visible:ring-4 focus-visible:ring-solei-gold focus:outline-none transition-all duration-300 w-full" 
            data-testid="card-salt-sanctuary"
          >
            <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full group-focus:-translate-x-full">
              <img 
                src="/attached_assets/Soléi salt sanctuary_1758407426887.jpeg" 
                alt="Soléi Salt Sanctuary - Luxury ecolodge with healing salt waters" 
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 group-focus:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
              <h3 className="text-2xl font-serif font-bold text-solei-navy mb-4">Soléi Salt Sanctuary</h3>
              <p className="text-gray-700 leading-relaxed">Where healing waters meet sustainable luxury in the heart of ancient lands.</p>
            </div>
          </button>

          {/* Middle Block (Hero) - Soléi Royale - spans 2 columns */}
          <button 
            type="button" 
            className="md:col-span-2 group relative overflow-hidden rounded-xl aspect-[4/3] md:aspect-[8/3] cursor-pointer shadow-lg hover:shadow-2xl focus-visible:ring-4 focus-visible:ring-solei-gold focus:outline-none transition-all duration-300 w-full" 
            data-testid="card-solei-royale"
          >
            <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full group-focus:-translate-x-full">
              <img 
                src="/attached_assets/solie royal-_1758409345569.png" 
                alt="Soléi Royale - Premier luxury ecolodge with traditional architecture" 
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 group-focus:translate-x-0 flex flex-col justify-center items-center p-8 text-center">
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-solei-navy mb-6">Soléi Royale</h3>
              <p className="text-gray-700 leading-relaxed text-lg max-w-md">The crown jewel of our collection. Where timeless elegance meets modern consciousness in an oasis of tranquility.</p>
            </div>
          </button>

          {/* Right Block - Soléi Old Town */}
          <button 
            type="button" 
            className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer shadow-lg hover:shadow-2xl focus-visible:ring-4 focus-visible:ring-solei-gold focus:outline-none transition-all duration-300 w-full" 
            data-testid="card-old-town"
          >
            <div className="absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-full group-focus:-translate-x-full">
              <img 
                src="/attached_assets/Soléi old town_1758407426883.jpg" 
                alt="Soléi Old Town - Boutique ecolodge in historic setting" 
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute inset-0 bg-white translate-x-full transition-transform duration-700 ease-in-out group-hover:translate-x-0 group-focus:translate-x-0 flex flex-col justify-center items-center p-6 text-center">
              <h3 className="text-2xl font-serif font-bold text-solei-navy mb-4">Soléi Old Town</h3>
              <p className="text-gray-700 leading-relaxed">Intimate luxury woven into the fabric of history, where past and present dance together.</p>
            </div>
          </button>

        </div>
      </div>
    </section>
  );
}