import { useState, useEffect } from 'react';
import { Dialog, Transition, DialogPanel } from '@headlessui/react';
import { XMarkIcon, SparklesIcon, MapPinIcon, CalendarIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useQuery } from '@tanstack/react-query';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Component imports
import { SimpleVideo } from '../components/simple-video';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Hotel interface with contact information
interface Hotel {
  name: string;
  img: string;
  blurb: string;
  coords?: [number, number];
  category: string;
  price: string;
  description: string;
  amenities: string[];
  eco: boolean;
  luxury: boolean;
  slug?: string;
  location?: string;
  phone?: string;
  email?: string;
}

// Decorative Palm Edge Component
function PalmEdge({ side = 'left', children }: { side?: 'left' | 'right'; children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className={`pointer-events-none select-none absolute opacity-30 w-60 lg:w-72 z-0 ${
        side === 'left' ? 'left-0 top-0' : 'right-0 top-0'
      }`}>
        {/* SVG Palm Frond - simplified inline SVG */}
        <svg viewBox="0 0 200 300" className="w-full h-full text-palmgreen">
          <path d="M100 250 Q80 200 60 150 Q40 100 50 50 Q60 20 100 10 Q140 20 150 50 Q160 100 140 150 Q120 200 100 250"
                fill="currentColor" fillOpacity="0.4" />
          <path d="M100 250 Q85 220 70 190 Q55 160 45 130 Q35 100 40 70 Q45 40 100 30 Q155 40 160 70 Q165 100 155 130 Q145 160 130 190 Q115 220 100 250"
                fill="currentColor" fillOpacity="0.2" />
        </svg>
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Night Sky Canvas Component
function NightSky() {
  useEffect(() => {
    const canvas = document.getElementById('siwa-night-sky') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion)').matches) {
      return;
    }

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: Array<{
      x: number;
      y: number;
      size: number;
      opacity: number;
      speed: number;
    }> = [];

    // Create 120 stars
    for (let i = 0; i < 120; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random(),
        speed: Math.random() * 0.02 + 0.01
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'white';

      stars.forEach(star => {
        star.opacity += star.speed;
        if (star.opacity > 1) star.opacity = 0;

        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas id="siwa-night-sky" className="absolute inset-0 w-full h-full pointer-events-none opacity-60" />;
}

// Hero Section Component
function SiwaHero() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen overflow-hidden">
      <SimpleVideo
        src="/attached_assets/siwa_1751042722081.mp4"
        fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <NightSky />
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="font-heading text-datesand text-4xl md:text-6xl lg:text-7xl mb-4">
          Siwa Oasis — Desert Sanctuary of Stillness
        </h1>
        <p className="max-w-2xl text-datesand/90 text-lg md:text-xl mb-8 leading-relaxed">
          Salt-lake serenity, oracle legends, and palm-shaded eco-luxury in Egypt's most mystical oasis.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => scrollToSection('hotels')}
            className="bg-palmgreen text-datesand px-8 py-3 rounded-full font-medium hover:bg-palmgreen/90 transition-colors duration-300 flex items-center justify-center gap-2"
          >
            <SparklesIcon className="w-5 h-5" />
            Explore Sanctuaries
          </button>
          <button 
            onClick={() => scrollToSection('plan')}
            className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-full font-medium hover:bg-white/30 transition-colors duration-300"
          >
            Plan Your Retreat
          </button>
        </div>
      </div>
    </section>
  );
}

// Sticky Navigation Component
function StickyNav() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight - 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-palmgreen/20 transition-transform duration-300 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-6 h-6 text-palmgreen" />
            <span className="font-heading text-xl text-palmgreen">Siwa Sanctuary</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hotels')} className="text-gray-700 hover:text-palmgreen transition-colors">Lodges</button>
            <button onClick={() => scrollToSection('experiences')} className="text-gray-700 hover:text-palmgreen transition-colors">Experiences</button>
            <button onClick={() => scrollToSection('offers')} className="text-gray-700 hover:text-palmgreen transition-colors">Offers</button>
            <button onClick={() => scrollToSection('plan')} className="bg-palmgreen text-datesand px-6 py-2 rounded-full hover:bg-palmgreen/90 transition-colors">Plan Retreat</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Hotels Carousel Component
function HotelsCarousel() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedHotel, setSelectedHotel] = useState<any>(null);

  // Fetch hotels from API
  const { data: siwaHotelsData = [] } = useQuery({
    queryKey: ['/api/hotels', 'siwa'],
    queryFn: () => fetch('/api/hotels?destination=siwa').then(res => res.json()),
    select: (data) => data || []
  });

  const categories = [
    { id: 'all', name: 'All Lodges', count: siwaHotelsData.length },
    { id: 'eco-luxury', name: 'Eco-Luxury', count: siwaHotelsData.filter(h => h.category === 'eco-luxury').length },
    { id: 'wellness', name: 'Wellness', count: siwaHotelsData.filter(h => h.category === 'wellness').length },
    { id: 'heritage', name: 'Heritage', count: siwaHotelsData.filter(h => h.category === 'heritage').length },
    { id: 'glamping', name: 'Desert Camps', count: siwaHotelsData.filter(h => h.category === 'glamping').length },
  ];

  const filteredHotels = selectedCategory === 'all' 
    ? siwaHotelsData 
    : siwaHotelsData.filter(hotel => hotel.category === selectedCategory);

  // Removed GSAP effects for testing

  return (
    <section id="hotels" className="py-16 bg-gradient-to-b from-white to-datesand/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="font-heading text-3xl md:text-4xl text-palmgreen mb-4">
            Desert Sanctuaries & Eco-Lodges
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From earth-brick ecolodges to luxury desert camps, discover accommodations that honor both comfort and conservation in the heart of the Sahara.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-8 reveal">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-palmgreen text-datesand shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-palmgreen/10 hover:text-palmgreen border border-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>

        {/* Hotels Swiper */}
        <div className="reveal">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="hotels-swiper"
          >
            {filteredHotels.map((hotel, index) => (
              <SwiperSlide key={hotel.name}>
                <div 
                  className="group relative rounded-2xl overflow-hidden shadow-xl bg-white cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                  onClick={() => setSelectedHotel(hotel)}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img 
                      src={hotel.img} 
                      alt={hotel.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-palmgreen/60 via-transparent to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 text-palmgreen px-3 py-1 rounded-full text-xs font-medium capitalize">
                        {hotel.category.replace('-', ' ')}
                      </span>
                    </div>
                    
                    {/* Price Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="bg-saltlake text-white px-3 py-1 rounded-full text-sm font-bold">
                        {hotel.price}
                      </span>
                    </div>
                    
                    {/* Content Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h3 className="text-xl font-heading font-bold mb-2">{hotel.name}</h3>
                      <p className="text-sm opacity-90 mb-3">{hotel.blurb}</p>
                      <div className="flex flex-wrap gap-2">
                        {hotel.amenities.slice(0, 2).map((amenity, idx) => (
                          <span key={idx} className="text-xs bg-white/20 px-2 py-1 rounded-full">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Hotel Detail Modal */}
      <Transition show={!!selectedHotel} as={Dialog} onClose={() => setSelectedHotel(null)}>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Transition.Child
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedHotel(null)} />
          </Transition.Child>

          <Transition.Child
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div className="relative bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {selectedHotel && (
                <>
                  <div className="relative">
                    <img src={selectedHotel.img} alt={selectedHotel.name} className="w-full h-64 object-cover" />
                    <button 
                      onClick={() => setSelectedHotel(null)}
                      className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      <XMarkIcon className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-heading font-bold text-palmgreen mb-2">{selectedHotel.name}</h3>
                        <span className="inline-block bg-palmgreen/10 text-palmgreen px-3 py-1 rounded-full text-sm font-medium capitalize">
                          {selectedHotel.category.replace('-', ' ')}
                        </span>
                      </div>
                      <span className="text-2xl font-bold text-saltlake">{selectedHotel.price}</span>
                    </div>
                    <p className="text-gray-600 mb-6">{selectedHotel.blurb}</p>
                    <div className="mb-6">
                      <h4 className="font-semibold text-palmgreen mb-3">Amenities & Features</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedHotel.amenities.map((amenity: string, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <SparklesIcon className="w-4 h-4 text-saltlake" />
                            {amenity}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mb-6 p-4 bg-datesand/20 rounded-lg border border-palmgreen/20">
                      <h4 className="font-semibold text-palmgreen mb-3 text-lg">Contact Information</h4>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <MapPinIcon className="w-5 h-5 text-saltlake flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Location</p>
                            <p className="text-sm font-medium text-gray-800">
                              {selectedHotel.location || 'Siwa Oasis, Egypt'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-saltlake text-xl flex-shrink-0">📞</span>
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Phone</p>
                            <a href={`tel:${selectedHotel.phone || '+20 120 688 7575'}`} className="text-sm font-medium text-palmgreen hover:text-saltlake">
                              {selectedHotel.phone || '+20 120 688 7575'}
                            </a>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-saltlake text-xl flex-shrink-0">✉️</span>
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Email</p>
                            <a href={`mailto:${selectedHotel.email || 'hello@lasolei.com'}`} className="text-sm font-medium text-palmgreen hover:text-saltlake">
                              {selectedHotel.email || 'hello@lasolei.com'}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <button className="w-full bg-palmgreen text-datesand py-3 rounded-lg font-semibold hover:bg-palmgreen/90 transition-colors duration-200">
                      Reserve This Sanctuary
                    </button>
                  </div>
                </>
              )}
            </div>
          </Transition.Child>
        </div>
      </Transition>
    </section>
  );
}

// Experiences Masonry Component
function ExperiencesMasonry() {
  const [selectedExperience, setSelectedExperience] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch experiences from API
  const { data: siwaExperiencesData = [] } = useQuery({
    queryKey: ['/api/experiences', 'siwa'],
    queryFn: () => fetch('/api/experiences?destination=siwa-oasis').then(res => res.json()),
    select: (data) => data || []
  });

  const categories = [
    { id: 'all', name: 'All Experiences' },
    { id: 'Salt Lakes', name: 'Salt Lakes' },
    { id: 'Desert & Dunes', name: 'Desert & Dunes' },
    { id: 'Culture & History', name: 'Culture & History' },
    { id: 'Wellbeing', name: 'Wellbeing' },
  ];

  const filteredExperiences = selectedCategory === 'all' 
    ? siwaExperiencesData 
    : siwaExperiencesData.filter(exp => exp.category === selectedCategory);

  // Removed GSAP effects for testing

  return (
    <section id="experiences" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <PalmEdge side="left">
          <div className="text-center mb-12 reveal">
            <h2 className="font-heading text-3xl md:text-4xl text-palmgreen mb-4">
              Healing Rituals & Desert Adventures
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From floating in mineral-rich salt lakes to stargazing under the clearest skies on Earth, discover transformative experiences rooted in ancient wisdom.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 reveal">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-palmgreen text-datesand'
                    : 'bg-gray-100 text-gray-700 hover:bg-palmgreen/10 hover:text-palmgreen'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Experiences Masonry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiences.map((experience, index) => (
              <div 
                key={experience.title} 
                className="experiences-reveal group relative rounded-xl overflow-hidden shadow-lg bg-white cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                onClick={() => setSelectedExperience(experience)}
              >
                <div className="relative h-64 overflow-hidden">
                  {experience.type === 'video' ? (
                    <SimpleVideo
                      src={experience.img}
                      fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <img 
                      src={experience.img} 
                      alt={experience.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-palmgreen/70 via-transparent to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-palmgreen px-3 py-1 rounded-full text-xs font-medium">
                      {experience.category}
                    </span>
                  </div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-saltlake text-white px-3 py-1 rounded-full text-sm font-bold">
                      {experience.price}
                    </span>
                  </div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-lg font-heading font-bold mb-1">{experience.title}</h3>
                    <p className="text-sm opacity-90 mb-2">{experience.summary}</p>
                    <div className="flex items-center gap-2 text-xs opacity-75">
                      <span>{experience.duration}</span>
                      {experience.eco && <span className="bg-green-500 px-2 py-0.5 rounded-full">Eco</span>}
                      {experience.wellness && <span className="bg-blue-500 px-2 py-0.5 rounded-full">Wellness</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PalmEdge>
      </div>

      {/* Experience Detail Modal */}
      <Transition show={!!selectedExperience} as={Dialog} onClose={() => setSelectedExperience(null)}>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Transition.Child
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedExperience(null)} />
          </Transition.Child>

          <Transition.Child
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div className="relative bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {selectedExperience && (
                <>
                  <div className="relative">
                    {selectedExperience.type === 'video' ? (
                      <SimpleVideo
                        src={selectedExperience.img}
                        fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
                        className="w-full h-64 object-cover"
                      />
                    ) : (
                      <img src={selectedExperience.img} alt={selectedExperience.title} className="w-full h-64 object-cover" />
                    )}
                    <button 
                      onClick={() => setSelectedExperience(null)}
                      className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      <XMarkIcon className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-heading font-bold text-palmgreen mb-2">{selectedExperience.title}</h3>
                        <span className="inline-block bg-palmgreen/10 text-palmgreen px-3 py-1 rounded-full text-sm font-medium">
                          {selectedExperience.category}
                        </span>
                      </div>
                      <span className="text-2xl font-bold text-saltlake">{selectedExperience.price}</span>
                    </div>
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                      <span>Duration: {selectedExperience.duration}</span>
                      <div className="flex gap-2">
                        {selectedExperience.eco && <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Eco-Friendly</span>}
                        {selectedExperience.luxury && <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">Luxury</span>}
                        {selectedExperience.wellness && <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">Wellness</span>}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-6">{selectedExperience.description}</p>
                    <button className="w-full bg-palmgreen text-datesand py-3 rounded-lg font-semibold hover:bg-palmgreen/90 transition-colors duration-200">
                      Add to Healing Plan
                    </button>
                  </div>
                </>
              )}
            </div>
          </Transition.Child>
        </div>
      </Transition>
    </section>
  );
}

// Salt Lakes CTA Component
function SaltLakesCta() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="offers" className="relative bg-gradient-to-r from-datesand/40 to-datesand/60 py-20 px-6">
      <PalmEdge side="right">
        <div className="text-center max-w-4xl mx-auto reveal">
          <h2 className="font-heading text-3xl md:text-5xl text-palmgreen mb-6">
            Heal in the Salt of the Earth
          </h2>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            Launch-year specials on therapeutic salt baths, mineral floats, and transformative eco-wellness retreats. 
            Experience healing traditions that have endured for millennia.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl">
              <SparklesIcon className="w-8 h-8 text-saltlake mx-auto mb-3" />
              <h3 className="font-heading text-lg text-palmgreen mb-2">Salt Lake Therapy</h3>
              <p className="text-gray-600 text-sm">Float effortlessly in mineral-rich waters</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-8 h-8 bg-saltlake rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white text-sm">◊</span>
              </div>
              <h3 className="font-heading text-lg text-palmgreen mb-2">Sand Bath Healing</h3>
              <p className="text-gray-600 text-sm">Ancient therapy using thermal desert sands</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl">
              <div className="w-8 h-8 bg-saltlake rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white text-sm">✦</span>
              </div>
              <h3 className="font-heading text-lg text-palmgreen mb-2">Wellness Immersion</h3>
              <p className="text-gray-600 text-sm">Complete mind-body restoration programs</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowModal(true)}
            className="bg-palmgreen text-datesand px-8 py-4 rounded-full font-semibold text-lg hover:bg-palmgreen/90 transition-colors duration-300 inline-flex items-center gap-2"
          >
            <SparklesIcon className="w-5 h-5" />
            Unlock Exclusive Offers
          </button>
        </div>
      </PalmEdge>

      {/* Offers Modal */}
      <Transition show={showModal} as={Dialog} onClose={() => setShowModal(false)}>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="font-heading text-2xl text-palmgreen mb-4">Launch Year Desert Specials</h3>
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-saltlake pl-4">
                <h4 className="font-semibold text-palmgreen">7-Day Healing Retreat</h4>
                <p className="text-gray-600 text-sm">Complete wellness package with all treatments</p>
                <p className="text-saltlake font-bold">$1,200 per person (Save 30%)</p>
              </div>
              <div className="border-l-4 border-saltlake pl-4">
                <h4 className="font-semibold text-palmgreen">Salt Lake Experience</h4>
                <p className="text-gray-600 text-sm">3-day therapeutic floating program</p>
                <p className="text-saltlake font-bold">$450 per person (Save 25%)</p>
              </div>
              <div className="border-l-4 border-saltlake pl-4">
                <h4 className="font-semibold text-palmgreen">Desert Stargazing Package</h4>
                <p className="text-gray-600 text-sm">Astronomy tours and night camping</p>
                <p className="text-saltlake font-bold">$320 per person (Save 20%)</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50"
              >
                Maybe Later
              </button>
              <button className="flex-1 bg-palmgreen text-datesand py-2 rounded-lg hover:bg-palmgreen/90">
                Claim Offer
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </section>
  );
}

// Plan Retreat Component
function PlanRetreat() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    healingFocus: 'stress-relief',
    accommodation: '',
    experiences: [] as string[],
    wellnessConsultation: true,
    specialRequests: ''
  });

  const [showToast, setShowToast] = useState(false);

  // Fetch hotels and experiences from API for form options
  const { data: siwaHotelsData = [] } = useQuery({
    queryKey: ['/api/hotels', 'siwa'],
    queryFn: () => fetch('/api/hotels?destination=siwa').then(res => res.json()),
    select: (data) => data || []
  });
  
  const { data: siwaExperiencesData = [] } = useQuery({
    queryKey: ['/api/experiences', 'siwa'],
    queryFn: () => fetch('/api/experiences?destination=siwa-oasis').then(res => res.json()),
    select: (data) => data || []
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success toast
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        checkIn: '',
        checkOut: '',
        guests: '2',
        healingFocus: 'stress-relief',
        accommodation: '',
        experiences: [],
        wellnessConsultation: true,
        specialRequests: ''
      });
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleExperienceChange = (experienceTitle: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      experiences: checked 
        ? [...prev.experiences, experienceTitle]
        : prev.experiences.filter(title => title !== experienceTitle)
    }));
  };

  return (
    <section id="plan" className="py-16 bg-gradient-to-b from-white to-datesand/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-12 reveal">
          <h2 className="font-heading text-3xl md:text-4xl text-palmgreen mb-4">
            Plan Your Desert Retreat
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Design your personalized healing journey through Siwa's ancient oasis. Our wellness experts will craft the perfect combination of accommodations, experiences, and treatments for your transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 reveal">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Check-in Date</label>
                  <input
                    type="date"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
                  <input
                    type="date"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Healing Focus</label>
                  <select
                    name="healingFocus"
                    value={formData.healingFocus}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                  >
                    <option value="detox">Detox & Cleansing</option>
                    <option value="stress-relief">Stress Relief</option>
                    <option value="spiritual">Spiritual Journey</option>
                    <option value="couples">Couples Retreat</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Lodge</label>
                <select
                  name="accommodation"
                  value={formData.accommodation}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                >
                  <option value="">Select lodge type</option>
                  {siwaHotelsData.map((hotel) => (
                    <option key={hotel.name} value={hotel.name}>
                      {hotel.name} - {hotel.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Healing Experiences</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {siwaExperiencesData.slice(0, 6).map((experience) => (
                    <label key={experience.title} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.experiences.includes(experience.title)}
                        onChange={(e) => handleExperienceChange(experience.title, e.target.checked)}
                        className="mr-3 text-palmgreen focus:ring-palmgreen"
                      />
                      <span className="text-sm text-gray-700">{experience.title}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="wellnessConsultation"
                    checked={formData.wellnessConsultation}
                    onChange={handleInputChange}
                    className="mr-3 text-palmgreen focus:ring-palmgreen"
                  />
                  <span className="text-sm text-gray-700">Include complimentary wellness consultation</span>
                </label>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                  placeholder="Any special requirements or requests..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-palmgreen text-datesand py-4 rounded-lg font-semibold text-lg hover:bg-palmgreen/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <CalendarIcon className="w-5 h-5" />
                Create My Desert Retreat
              </button>
            </form>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24 reveal">
              <h3 className="font-heading text-xl text-palmgreen mb-4">Retreat Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Dates:</span>
                  <span className="font-medium">
                    {formData.checkIn && formData.checkOut 
                      ? `${new Date(formData.checkIn).toLocaleDateString()} - ${new Date(formData.checkOut).toLocaleDateString()}`
                      : 'Not selected'
                    }
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Guests:</span>
                  <span className="font-medium">{formData.guests}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Focus:</span>
                  <span className="font-medium capitalize">{formData.healingFocus.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Experiences:</span>
                  <span className="font-medium">{formData.experiences.length} selected</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-xs text-gray-500 mb-4">*Final pricing confirmed after consultation</p>
              </div>

              <div className="p-4 bg-datesand/20 rounded-lg">
                <h4 className="font-semibold text-palmgreen mb-2">Why Siwa Sanctuary?</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• World-class dark sky stargazing</li>
                  <li>• Therapeutic mineral salt lakes</li>
                  <li>• Ancient oracle temple heritage</li>
                  <li>• Sustainable eco-tourism practices</li>
                  <li>• Authentic Berber cultural experiences</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-palmgreen text-datesand px-6 py-3 rounded-lg shadow-lg z-50">
          <p className="font-medium">Retreat inquiry submitted! We'll contact you within 24 hours.</p>
        </div>
      )}
    </section>
  );
}

// Main Siwa Sanctuary Page Component
export default function SiwaSanctuary() {
  return (
    <div className="min-h-screen">
      <SiwaHero />
      <StickyNav />
      <HotelsCarousel />
      <ExperiencesMasonry />
      <SaltLakesCta />
      <PlanRetreat />
    </div>
  );
}