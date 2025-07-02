import { useEffect, useState } from 'react';
import { Building2, MapPin, Plane, Hotel, Waves, Mountain, Star, Users, Car, Utensils, ChevronLeft, ChevronRight, Anchor, Umbrella, Zap, UtensilsCrossed, Sparkles, Music, Sun, Moon, TreePine } from 'lucide-react';
import { SimpleVideo } from '@/components/simple-video';
import siwaHotelsData from '@/data/siwa-hotels.json';
import siwaExperiencesData from '@/data/siwa-experiences.json';

// Helper function to get icon for experience category
function getSiwaExperienceIcon(category: string) {
  switch (category) {
    case 'salt-lakes':
      return Waves;
    case 'desert-dunes':
      return Mountain;
    case 'culture-history':
      return Star;
    case 'wellbeing':
      return Sparkles;
    case 'dining':
      return UtensilsCrossed;
    default:
      return Sun;
  }
}

// Sticky Navigation Component
function StickyNav() {
  const [activeSection, setActiveSection] = useState('hero');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sections = [
    { id: 'hero', label: 'Sanctuary' },
    { id: 'hotels', label: 'Lodges' },
    { id: 'experiences', label: 'Healing' },
    { id: 'offers', label: 'Specials' },
    { id: 'plan', label: 'Plan Retreat' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections.reverse()) {
        const element = document.getElementById(section.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="font-heading text-xl font-bold text-palmgreen">Siwa Oasis</div>
          <div className="hidden md:flex space-x-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  activeSection === section.id
                    ? 'text-palmgreen border-b-2 border-palmgreen'
                    : 'text-gray-600 hover:text-palmgreen'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

// Hero Section with Night Sky
function Hero() {
  useEffect(() => {
    // Simple animation for hero elements
    const heroHeading = document.querySelector('.hero-heading');
    if (heroHeading) {
      heroHeading.classList.add('animate-fadeInUp');
    }
  }, []);

  return (
    <section id="hero" className="relative h-screen bg-black overflow-hidden">
      {/* Video Background */}
      <SimpleVideo
        src="/attached_assets/siwa_1751042722081.mp4"
        fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Night Sky Canvas */}
      <canvas id="night-sky" className="absolute inset-0 w-full h-full pointer-events-none opacity-30" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center h-full justify-center text-center px-4">
        <h1 className="hero-heading font-heading text-datesand text-4xl md:text-6xl lg:text-7xl mb-4 opacity-0">
          Siwa Oasis
        </h1>
        <p className="hero-heading text-datesand text-lg md:text-xl mb-2 opacity-0" style={{ animationDelay: '0.3s' }}>
          Egypt's Desert Sanctuary
        </p>
        <p className="hero-heading text-datesand/80 max-w-xl text-sm md:text-base mb-8 opacity-0" style={{ animationDelay: '0.6s' }}>
          Salt-lake serenity, ancient oracle legends, and palm-shaded eco-luxury.
        </p>
        <a 
          href="#plan" 
          className="hero-heading inline-flex items-center gap-2 bg-palmgreen text-datesand px-8 py-3 rounded-full font-medium hover:bg-palmgreen/90 transition-colors duration-300 opacity-0"
          style={{ animationDelay: '0.9s' }}
        >
          <TreePine className="w-4 h-4" />
          Plan Your Retreat
        </a>
      </div>
    </section>
  );
}

// Hotels Carousel Component
function HotelsCarousel() {
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const categories = [
    { id: 'all', label: 'All Lodges', icon: Building2 },
    { id: 'eco-luxury', label: 'Eco Luxury', icon: TreePine },
    { id: 'wellness', label: 'Wellness', icon: Sparkles },
    { id: 'heritage', label: 'Heritage', icon: Star },
    { id: 'glamping', label: 'Desert Camps', icon: Mountain }
  ];

  const filteredHotels = activeCategory === 'all' 
    ? siwaHotelsData 
    : siwaHotelsData.filter(hotel => hotel.category === activeCategory);

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === activeCategory) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveCategory(categoryId);
      setIsTransitioning(false);
    }, 200);
  };

  const scrollContainer = (direction: 'left' | 'right') => {
    const container = document.getElementById(`hotels-scroll-${activeCategory}`);
    if (container) {
      const scrollAmount = 320;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hotels" className="py-16 bg-gradient-to-b from-datesand/20 to-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <h2 className="text-center font-heading text-3xl md:text-4xl text-palmgreen mb-4">
          Desert Sanctuaries & Eco Lodges
        </h2>
        <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
          From earth-brick ecolodges to luxury desert camps, discover accommodations that honor both ancient traditions and modern comfort in the heart of Egypt's most mystical oasis.
        </p>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 animate-fadeInUp ${
                  activeCategory === category.id
                    ? 'bg-palmgreen text-datesand shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:border-palmgreen/30'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <IconComponent className="w-4 h-4" />
                {category.label}
              </button>
            );
          })}
        </div>
        
        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={() => scrollContainer('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-palmgreen p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
            style={{ marginLeft: '-20px' }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={() => scrollContainer('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-palmgreen p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
            style={{ marginRight: '-20px' }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Scrollable Hotel Cards */}
          <div 
            id={`hotels-scroll-${activeCategory}`}
            className={`flex gap-6 overflow-x-auto scroll-smooth pb-4 ${isTransitioning ? 'opacity-50' : 'opacity-100'} transition-opacity duration-300`}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <style dangerouslySetInnerHTML={{
              __html: `
                #hotels-scroll-${activeCategory}::-webkit-scrollbar {
                  display: none;
                }
              `
            }} />
            
            {filteredHotels.map((hotel, index) => (
              <div 
                key={hotel.name} 
                className="flex-none w-80 group relative rounded-xl overflow-hidden shadow-lg bg-white transform transition-all duration-500 hover:scale-105 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={hotel.img} 
                    alt={hotel.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-palmgreen/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <button
                      onClick={() => setSelectedHotel(hotel)}
                      className="flex items-center gap-2 bg-saltlake text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-saltlake/80 transition-all duration-200 hover:scale-105"
                    >
                      <Hotel className="w-4 h-4" />
                      Explore Sanctuary →
                    </button>
                  </div>
                  
                  {/* Category Badge with Icon */}
                  <div className="absolute top-4 right-4">
                    <span className="flex items-center gap-1 bg-white/90 text-palmgreen px-3 py-1 rounded-full text-xs font-medium capitalize">
                      {hotel.category === 'eco-luxury' && <TreePine className="w-3 h-3" />}
                      {hotel.category === 'wellness' && <Sparkles className="w-3 h-3" />}
                      {hotel.category === 'heritage' && <Star className="w-3 h-3" />}
                      {hotel.category === 'glamping' && <Mountain className="w-3 h-3" />}
                      {hotel.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-saltlake mt-1 flex-shrink-0" />
                    <h3 className="text-lg font-heading font-bold text-palmgreen line-clamp-1">{hotel.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">{hotel.blurb}</p>
                  <div className="flex flex-wrap gap-2">
                    {hotel.amenities?.slice(0, 2).map((amenity) => (
                      <span key={amenity} className="flex items-center gap-1 bg-palmgreen/10 text-palmgreen px-3 py-1 rounded-full text-xs font-medium">
                        {amenity.includes('Spa') && <Sparkles className="w-3 h-3" />}
                        {amenity.includes('Dining') && <Utensils className="w-3 h-3" />}
                        {amenity.includes('Eco') && <TreePine className="w-3 h-3" />}
                        {amenity.includes('Pool') && <Waves className="w-3 h-3" />}
                        {amenity}
                      </span>
                    ))}
                    {hotel.amenities && hotel.amenities.length > 2 && (
                      <span className="text-gray-400 text-xs px-2 py-1">
                        +{hotel.amenities.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hotel Count */}
        <div className="text-center mt-8">
          <p className={`text-gray-500 text-sm transition-all duration-300 ${isTransitioning ? 'opacity-50' : 'opacity-100'}`}>
            <span className="inline-flex items-center gap-1">
              <Building2 className="w-4 h-4" />
              Showing {filteredHotels.length} {activeCategory === 'all' ? 'lodge' + (filteredHotels.length !== 1 ? 's' : '') : categories.find(c => c.id === activeCategory)?.label.toLowerCase()}
            </span>
          </p>
        </div>
      </div>

      {/* Hotel Detail Modal */}
      {selectedHotel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setSelectedHotel(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={selectedHotel.img} alt={selectedHotel.name} className="w-full h-64 object-cover" />
              <button 
                onClick={() => setSelectedHotel(null)}
                className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 w-8 h-8 rounded-full flex items-center justify-center"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-saltlake mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-2xl font-heading font-bold text-palmgreen mb-2">{selectedHotel.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 bg-palmgreen/10 text-palmgreen px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {selectedHotel.category === 'eco-luxury' && <TreePine className="w-3 h-3" />}
                      {selectedHotel.category === 'wellness' && <Sparkles className="w-3 h-3" />}
                      {selectedHotel.category === 'heritage' && <Star className="w-3 h-3" />}
                      {selectedHotel.category === 'glamping' && <Mountain className="w-3 h-3" />}
                      {selectedHotel.category.replace('-', ' ')}
                    </span>
                    {selectedHotel.eco && (
                      <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        <TreePine className="w-3 h-3" />
                        Eco-Friendly
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 mb-6">{selectedHotel.description}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-6">
                {selectedHotel.amenities?.map((amenity: string) => (
                  <span key={amenity} className="flex items-center gap-1 bg-gray-50 text-gray-700 px-3 py-2 rounded-lg text-sm">
                    {amenity.includes('Spa') && <Sparkles className="w-3 h-3" />}
                    {amenity.includes('Dining') && <Utensils className="w-3 h-3" />}
                    {amenity.includes('Eco') && <TreePine className="w-3 h-3" />}
                    {amenity.includes('Pool') && <Waves className="w-3 h-3" />}
                    {amenity}
                  </span>
                ))}
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-palmgreen text-datesand py-3 rounded-lg font-semibold hover:bg-palmgreen/90 transition-colors duration-200">
                <Star className="w-4 h-4" />
                Add to Retreat Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function SiwaOasis() {
  useEffect(() => {
    // Initialize night sky canvas animation
    const canvas = document.getElementById('night-sky') as HTMLCanvasElement;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const stars: { x: number; y: number; opacity: number; speed: number }[] = [];
        
        // Create stars
        for (let i = 0; i < 120; i++) {
          stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            opacity: Math.random(),
            speed: Math.random() * 0.02 + 0.01
          });
        }
        
        const animate = () => {
          if (!ctx || !canvas) return;
          
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = 'white';
          
          stars.forEach(star => {
            star.opacity += star.speed;
            if (star.opacity > 1) star.opacity = 0;
            
            ctx.globalAlpha = star.opacity;
            ctx.beginPath();
            ctx.arc(star.x, star.y, 1, 0, Math.PI * 2);
            ctx.fill();
          });
          
          requestAnimationFrame(animate);
        };
        
        animate();
        
        // Handle resize
        const handleResize = () => {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        };
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }
    }
  }, []);

  return (
    <div className="min-h-screen">
      <StickyNav />
      <Hero />
      <HotelsCarousel />
      {/* More sections to be added */}
    </div>
  );
}