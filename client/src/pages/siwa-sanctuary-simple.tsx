import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { SimpleVideo } from '../components/simple-video';
import siwaHotelsData from '../data/siwaHotels.json';
import siwaExperiencesData from '../data/siwaExperiences.json';
import Layout from "@/components/layout/layout";
import { useToast } from '@/hooks/use-toast';
import { 
  SparklesIcon, 
  BuildingOfficeIcon, 
  HomeModernIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MapPinIcon,
  StarIcon,
  BeakerIcon,
  HomeIcon
} from '@heroicons/react/24/outline';

// Hotel category icon helper
function getHotelCategoryIcon(category: string) {
  switch (category) {
    case 'eco-luxury':
      return BeakerIcon;
    case 'wellness':
      return SparklesIcon;
    case 'heritage':
      return BuildingOfficeIcon;
    case 'glamping':
      return HomeModernIcon;
    default:
      return HomeModernIcon;
  }
}

// Convert hotel name to URL slug
function hotelNameToSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[àáäâ]/g, 'a')
    .replace(/[èéëê]/g, 'e')
    .replace(/[ìíïî]/g, 'i')
    .replace(/[òóöô]/g, 'o')
    .replace(/[ùúüû]/g, 'u')
    .replace(/é/g, 'e')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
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
            <span className="font-heading text-xl text-palmgreen">Siwa Sanctuary</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hotels')} className="text-gray-700 hover:text-palmgreen transition-colors">Lodges</button>
            <button onClick={() => scrollToSection('experiences')} className="text-gray-700 hover:text-palmgreen transition-colors">Experiences</button>
            <button onClick={() => scrollToSection('plan')} className="bg-palmgreen text-datesand px-6 py-2 rounded-full hover:bg-palmgreen/90 transition-colors">Plan Retreat</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Test component to verify basic functionality
function SiwaSanctuarySimple() {
  const [test, setTest] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentHotelIndex, setCurrentHotelIndex] = useState(0);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    specialRequests: ''
  });
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Filter hotels based on selected category
  const filteredHotels = selectedCategory === 'all' 
    ? siwaHotelsData 
    : siwaHotelsData.filter(hotel => hotel.category === selectedCategory);

  // Reset carousel index when category changes
  useEffect(() => {
    setCurrentHotelIndex(0);
  }, [selectedCategory]);

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      // Force re-render to update responsive calculations
      setCurrentHotelIndex(prev => Math.min(prev, Math.max(0, filteredHotels.length - (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1))));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [filteredHotels.length]);

  // Enhanced carousel navigation with smooth transitions
  const nextHotel = () => {
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, filteredHotels.length - visibleCards);
    if (currentHotelIndex < maxIndex) {
      setCurrentHotelIndex(prev => prev + 1);
    }
  };

  const previousHotel = () => {
    if (currentHotelIndex > 0) {
      setCurrentHotelIndex(prev => prev - 1);
    }
  };

  // Touch/mouse handlers for swipe functionality
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollLeft(currentHotelIndex);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX);
    setScrollLeft(currentHotelIndex);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX;
    const walk = (startX - x) / 300; // Adjust sensitivity
    const newIndex = Math.round(scrollLeft + walk);
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, filteredHotels.length - visibleCards);
    const clampedIndex = Math.max(0, Math.min(newIndex, maxIndex));
    setCurrentHotelIndex(clampedIndex);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX;
    const walk = (startX - x) / 300; // Adjust sensitivity
    const newIndex = Math.round(scrollLeft + walk);
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, filteredHotels.length - visibleCards);
    const clampedIndex = Math.max(0, Math.min(newIndex, maxIndex));
    setCurrentHotelIndex(clampedIndex);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Calculate responsive card width and transform
  const getCardWidth = () => {
    if (typeof window === 'undefined') return 384;
    if (window.innerWidth >= 1280) return 384; // xl: w-96
    if (window.innerWidth >= 1024) return 320; // lg: w-80  
    if (window.innerWidth >= 768) return 320; // md: w-80 
    return window.innerWidth - 32; // mobile: full width minus small padding for edges
  };

  const getTransformValue = () => {
    const cardWidth = getCardWidth();
    const gap = 24; // gap-6
    return -(currentHotelIndex * (cardWidth + gap));
  };

  const getVisibleCards = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3; // desktop: 3 cards
    if (window.innerWidth >= 768) return 2; // tablet: 2 cards
    return 1; // mobile: 1 card
  };

  // Function to calculate next day date
  const getNextDay = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    date.setDate(date.getDate() + 1);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Handle check-in date change and auto-set check-out to next day
  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checkInDate = e.target.value;
    const nextDay = getNextDay(checkInDate);

    setFormData(prev => ({
      ...prev,
      checkIn: checkInDate,
      checkOut: nextDay
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.checkIn || !formData.checkOut) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'retreat_booking',
          name: formData.name,
          email: formData.email,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          guests: formData.guests,
          specialRequests: formData.specialRequests,
          subject: 'New Desert Retreat Booking Request'
        }),
      });

      if (response.ok) {
        toast({
          title: "Retreat Request Sent!",
          description: "We'll contact you within 24 hours to plan your perfect desert retreat.",
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          checkIn: '',
          checkOut: '',
          guests: '2',
          specialRequests: ''
        });
      } else {
        throw new Error('Failed to send retreat request');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send retreat request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <StickyNav />
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <SimpleVideo
          src="/attached_assets/siwa_1751042722081.mp4"
          fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="font-heading text-datesand text-4xl md:text-6xl lg:text-7xl mb-4">
            Siwa Sanctuary
          </h1>
          <p className="max-w-2xl text-datesand/90 text-lg md:text-xl mb-8 leading-relaxed">
            Desert sanctuary of healing and wellness
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => document.getElementById('hotels')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-palmgreen text-datesand px-8 py-3 rounded-full font-medium hover:bg-palmgreen/90 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <SparklesIcon className="w-5 h-5" />
              Explore Sanctuaries
            </button>
            <button 
              onClick={() => document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-full font-medium hover:bg-white/30 transition-colors duration-300"
            >
              Plan Your Retreat
            </button>
          </div>
        </div>
      </section>

      {/* Hotels Section */}
      <section id="hotels" className="py-12 md:py-16 bg-gradient-to-b from-white to-datesand/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-palmgreen mb-4">
              Desert Sanctuaries & Eco-Lodges
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From earth-brick ecolodges to luxury desert camps, discover accommodations that honor both comfort and conservation in the heart of the Sahara.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-8 px-2">
            {[
              { id: 'all', name: 'All Lodges', count: siwaHotelsData.length },
              { id: 'eco-luxury', name: 'Eco-Luxury', count: siwaHotelsData.filter(h => h.category === 'eco-luxury').length },
              { id: 'wellness', name: 'Wellness', count: siwaHotelsData.filter(h => h.category === 'wellness').length },
              { id: 'heritage', name: 'Heritage', count: siwaHotelsData.filter(h => h.category === 'heritage').length },
              { id: 'glamping', name: 'Desert Resort', count: siwaHotelsData.filter(h => h.category === 'glamping').length },
            ].map((category) => {
              const IconComponent = category.id !== 'all' ? getHotelCategoryIcon(category.id) : HomeIcon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`group flex items-center gap-1.5 md:gap-2 px-3 md:px-6 py-2 md:py-3 rounded-full font-medium text-sm md:text-base transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category.id
                      ? 'bg-palmgreen text-datesand shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-palmgreen/10 hover:text-palmgreen border border-gray-200 hover:border-palmgreen/30'
                  }`}
                >
                  <IconComponent className={`w-4 h-4 transition-colors duration-300 ${
                    selectedCategory === category.id ? 'text-datesand' : 'text-saltlake group-hover:text-palmgreen'
                  }`} />
                  <span>{category.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full transition-colors duration-300 ${
                    selectedCategory === category.id 
                      ? 'bg-datesand/20 text-datesand' 
                      : 'bg-gray-100 text-gray-500 group-hover:bg-palmgreen/10 group-hover:text-palmgreen'
                  }`}>
                    {category.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hotels Horizontal Carousel */}
          <div className="relative">
            {/* Carousel Container */}
            <div 
              className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div 
                className={`flex gap-6 transition-transform duration-700 ease-out ${isDragging ? 'duration-0' : ''}`}
                style={{
                  transform: `translateX(${getTransformValue()}px)`,
                }}
              >
                {filteredHotels.map((hotel) => {
                  const IconComponent = getHotelCategoryIcon(hotel.category);
                  // Use the correct slug for Solei Desert Retreat
                  const hotelSlug = hotel.name === "Solei Desert Retreat" ? "solei-desert-retreat" : hotelNameToSlug(hotel.name);
                  return (
                    <Link 
                      key={hotel.name} 
                      href={`/hotel/${hotelSlug}`}
                      className="flex-none w-full md:w-80 lg:w-80 xl:w-96 group cursor-pointer px-2 md:px-3 block"
                      style={{
                        width: typeof window !== 'undefined' && window.innerWidth < 768 
                          ? `${window.innerWidth - 32}px` 
                          : undefined
                      }}
                    >
                      <div className="bg-white rounded-2xl overflow-hidden shadow-xl transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                        <div className="relative h-64 md:h-80 overflow-hidden rounded-t-2xl">
                          <img 
                            src={hotel.img} 
                            alt={hotel.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-palmgreen/60 via-transparent to-transparent" />

                          {/* Category Icon Badge */}
                          <div className="absolute top-4 left-4">
                            <div className="flex items-center gap-2 bg-white/90 text-palmgreen px-3 py-1.5 rounded-full text-xs font-medium">
                              <IconComponent className="w-3.5 h-3.5" />
                              <span className="capitalize">{hotel.category.replace('-', ' ')}</span>
                            </div>
                          </div>

                          {/* Price Badge */}
                          <div className="absolute top-4 right-4 z-10">
                            <span className="bg-saltlake text-white px-2.5 py-1.5 rounded-full text-xs font-bold shadow-lg whitespace-nowrap">
                              {hotel.price}
                            </span>
                          </div>

                          {/* Content Overlay */}
                          <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 right-4 md:right-6 text-white">
                            <div className="flex items-start gap-2 md:gap-3 mb-2">
                              <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-datesand mt-0.5 flex-shrink-0" />
                              <h3 className="text-lg md:text-xl font-heading font-bold leading-tight">{hotel.name}</h3>
                            </div>
                            <p className="text-xs md:text-sm opacity-90 mb-2 md:mb-3 line-clamp-2">{hotel.blurb}</p>
                            <div className="flex items-center gap-1 md:gap-2 text-xs opacity-75">
                              <MapPinIcon className="w-3 h-3" />
                              <span>Siwa Oasis, Egypt</span>
                            </div>
                          </div>
                        </div>

                        {/* Hotel Details */}
                        <div className="p-4 md:p-6">
                          <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                            {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                              <span key={idx} className="text-xs bg-datesand/20 text-palmgreen px-2 py-1 rounded-full flex items-center gap-1">
                                <StarIcon className="w-3 h-3" />
                                {amenity}
                              </span>
                            ))}
                          </div>
                          <button className="w-full bg-gradient-to-r from-palmgreen to-saltlake text-datesand py-2.5 md:py-3 rounded-lg font-semibold hover:from-palmgreen/90 hover:to-saltlake/90 transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base">
                            <SparklesIcon className="w-4 h-4" />
                            Explore Sanctuary
                          </button>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Navigation Arrows - Hidden on Mobile */}
            {filteredHotels.length > getVisibleCards() && (
              <>
                <button
                  onClick={previousHotel}
                  disabled={currentHotelIndex === 0}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 hover:bg-white text-palmgreen p-3 rounded-full shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 z-10 hidden md:flex"
                >
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <button
                  onClick={nextHotel}
                  disabled={currentHotelIndex >= Math.max(0, filteredHotels.length - getVisibleCards())}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 hover:bg-white text-palmgreen p-3 rounded-full shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 z-10 hidden md:flex"
                >
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Dots Indicator - Enhanced for Mobile */}
            {filteredHotels.length > getVisibleCards() && (
              <div className="flex justify-center mt-6 md:mt-8 gap-2 md:gap-3">
                {Array.from({ length: Math.max(0, filteredHotels.length - getVisibleCards() + 1) }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentHotelIndex(index)}
                    className={`rounded-full transition-all duration-300 touch-manipulation ${
                      currentHotelIndex === index 
                        ? 'bg-palmgreen w-6 md:w-8 h-2 md:h-2' 
                        : 'bg-gray-300 hover:bg-saltlake w-2 h-2 md:w-2 md:h-2'
                    }`}
                    style={{ minWidth: '16px', minHeight: '16px' }} // Better touch targets on mobile
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Experiences Section */}
      <section id="experiences" className="py-16 bg-datesand/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl text-palmgreen mb-4">
              Healing Rituals & Desert Adventures
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From floating in mineral-rich salt lakes to stargazing under the clearest skies on Earth, discover transformative experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siwaExperiencesData.slice(0, 6).map((experience) => {
              // Generate URL slug and proper links for experience pages
              const experienceSlug = experience.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

              // Map experiences to their actual page routes
              let experienceLink = `#${experienceSlug}`;

              if (experience.title === 'Salt Lake Float Therapy') {
                experienceLink = `/experience/salt-lake-float-therapy`;
              } else if (experience.title === 'Sunset Sand-Surfing') {
                experienceLink = `/experience/sunset-sand-surfing`;
              } else if (experience.title.includes('Cleopatra')) {
                experienceLink = `/experience/cleopatra-spring-soak`;
              } else if (experience.title.includes('Oracle')) {
                experienceLink = `/experience/oracle-temple-pilgrimage`;
              } else if (experience.title.includes('Desert') && (experience.title.includes('Meditation') || experience.title.includes('Stargazing'))) {
                experienceLink = `/experience/desert-breathwork-meditation`;
              } else if (experience.title === 'Traditional Sand Bath Healing') {
                experienceLink = `/experience/traditional-sand-bath-healing`;
              }

              return (
                <Link 
                  key={experience.title} 
                  href={experienceLink}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer block"
                >
                  <div className="relative h-48">
                    {experience.type === 'video' ? (
                      <SimpleVideo
                        src={experience.img}
                        fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img 
                        src={experience.img} 
                        alt={experience.title} 
                        className="w-full h-full object-cover" 
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 text-palmgreen px-3 py-1 rounded-full text-xs font-medium">
                        {experience.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-saltlake text-white px-3 py-1 rounded-full text-sm font-bold">
                        {experience.price}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg text-palmgreen mb-2">{experience.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{experience.summary}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                      <span>{experience.duration}</span>
                      <div className="flex gap-1">
                        {experience.eco && <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Eco</span>}
                        {experience.wellness && <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Wellness</span>}
                        {experience.luxury && <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">Luxury</span>}
                      </div>
                    </div>
                    {(experience.title === 'Salt Lake Float Therapy' || 
                      experience.title === 'Sunset Sand-Surfing' ||
                      experience.title.includes('Cleopatra') ||
                      experience.title.includes('Oracle') ||
                      experience.title === 'Traditional Sand Bath Healing' ||
                      (experience.title.includes('Desert') && (experience.title.includes('Meditation') || experience.title.includes('Stargazing')))) && (
                      <div className="mt-4 flex items-center gap-2 text-teal-600 font-medium text-sm">
                        <span>View Details</span>
                        <ChevronRightIcon className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Traveller Stories & Testimonials */}
      <section className="py-16 bg-gradient-to-b from-datesand/10 to-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-palmgreen mb-4">
              Stories from the Sanctuary
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover how travelers have found healing, peace, and transformation in the ancient oasis of Siwa.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                location: "Singapore",
                lodge: "Adrère Amellal",
                stay: "March 2024",
                quote: "The silence of the desert and the warmth of Siwan hospitality created a space for deep reflection I had never experienced before."
              },
              {
                name: "Marcus Rodriguez",
                location: "Barcelona",
                lodge: "Siwa Shali Resort",
                stay: "January 2024",
                quote: "Floating in the salt lakes at sunset while listening to desert winds - it was like being held by the earth itself."
              },
              {
                name: "Amira Hassan",
                location: "Cairo",
                lodge: "Taziry Ecolodge",
                stay: "December 2023",
                quote: "The healing sand baths and date palm shade walks reconnected me with ancestral wisdom I didn't know I was missing."
              }
            ].map((testimonial, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-palmgreen to-saltlake flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-semibold text-palmgreen">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                      <p className="text-xs text-saltlake font-medium">{testimonial.lodge}</p>
                    </div>
                  </div>
                  <blockquote className="text-gray-700 text-sm leading-relaxed mb-4 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Stayed {testimonial.stay}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability & Community Impact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-palmgreen mb-4">
              Sustainable Tourism & Community Impact
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience authentic Siwa while supporting local communities and preserving the oasis ecosystem for future generations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Impact Statistics */}
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-palmgreen/10 to-saltlake/10 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-palmgreen/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <SparklesIcon className="w-6 h-6 text-palmgreen" />
                  </div>
                  <h4 className="text-2xl font-bold text-palmgreen mb-1">100%</h4>
                  <p className="text-sm text-gray-600">Solar Powered Lodges</p>
                </div>
                <div className="bg-gradient-to-br from-saltlake/10 to-palmgreen/10 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-saltlake/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <HomeModernIcon className="w-6 h-6 text-saltlake" />
                  </div>
                  <h4 className="text-2xl font-bold text-saltlake mb-1">85%</h4>
                  <p className="text-sm text-gray-600">Local Staff Employment</p>
                </div>
                <div className="bg-gradient-to-br from-palmgreen/10 to-datesand/20 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-palmgreen/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <BeakerIcon className="w-6 h-6 text-palmgreen" />
                  </div>
                  <h4 className="text-2xl font-bold text-palmgreen mb-1">90%</h4>
                  <p className="text-sm text-gray-600">Water Recycling Rate</p>
                </div>
                <div className="bg-gradient-to-br from-datesand/20 to-saltlake/10 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 bg-saltlake/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <BuildingOfficeIcon className="w-6 h-6 text-saltlake" />
                  </div>
                  <h4 className="text-2xl font-bold text-saltlake mb-1">200+</h4>
                  <p className="text-sm text-gray-600">Local Families Supported</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-palmgreen/5 to-saltlake/5 rounded-xl p-6">
                <h4 className="font-heading text-lg text-palmgreen mb-3">Community Programs</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-palmgreen rounded-full"></div>
                    Women's handicraft cooperative supporting 50+ artisans
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-saltlake rounded-full"></div>
                    Date palm cultivation training programs
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-palmgreen rounded-full"></div>
                    Traditional building methods preservation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-saltlake rounded-full"></div>
                    Eco-tourism guide certification programs
                  </li>
                </ul>
              </div>
            </div>

            {/* Community Impact Visual */}
            <div className="relative">
              <div className="bg-gradient-to-br from-palmgreen via-saltlake to-datesand rounded-2xl p-8 text-white">
                <h4 className="font-heading text-xl mb-4">Plant Date Palms with Your Stay</h4>
                <p className="mb-6 opacity-90">
                  For every 3-night stay, we plant 5 date palm saplings with local families, creating sustainable income and preserving the oasis ecosystem.
                </p>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold">2,500+</div>
                    <div className="text-xs opacity-75">Trees Planted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">45</div>
                    <div className="text-xs opacity-75">Families Involved</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-xs opacity-75">Years Active</div>
                  </div>
                </div>
                <button className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-6 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-colors duration-300">
                  Add $20 Tree Planting to Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Salt Lakes CTA Section */}
      <section className="py-20 bg-gradient-to-r from-saltlake via-palmgreen to-saltlake relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/20 to-black/30" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h2 className="font-heading text-4xl md:text-5xl text-datesand mb-6">
            Float in Ancient Salt Lakes
          </h2>
          <p className="text-datesand/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the therapeutic benefits of Siwa's mineral-rich salt lakes, where ancient Egyptians sought healing for thousands of years.
          </p>
          <div className="flex justify-center">
            <Link href="/salt-lake-float-therapy">
              <button className="bg-datesand text-palmgreen px-8 py-4 rounded-full font-semibold hover:bg-datesand/90 transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105">
                <SparklesIcon className="w-5 h-5" />
                Book Salt Lake Experience
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Plan Retreat Form */}
      <section id="plan" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl text-palmgreen mb-4">
              Plan Your Desert Retreat
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Design your personalized healing journey through Siwa's ancient oasis. Our wellness experts will craft the perfect retreat for your transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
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
                    value={formData.checkIn}
                    onChange={handleCheckInChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Check-out Date</label>
                  <input
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) => setFormData(prev => ({ ...prev, checkOut: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData(prev => ({ ...prev, guests: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-palmgreen focus:border-transparent"
                  placeholder="Any special requirements or requests..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-palmgreen text-datesand py-4 rounded-lg font-semibold text-lg hover:bg-palmgreen/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending Request...' : 'Create My Desert Retreat'}
              </button>
            </form>

            <div className="space-y-6">
              <div className="bg-datesand/20 rounded-xl p-6">
                <h3 className="font-heading text-xl text-palmgreen mb-4">Why Siwa Sanctuary?</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>World-class dark sky stargazing reserve</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Therapeutic mineral salt lakes for healing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Ancient oracle temple heritage site</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Sustainable eco-tourism practices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-saltlake">•</span>
                    <span>Authentic Berber cultural experiences</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-heading text-xl text-palmgreen mb-4">Retreat Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dates:</span>
                    <span className="font-medium">
                      {formData.checkIn && formData.checkOut 
                        ? `${new Date(formData.checkIn).toLocaleDateString()} - ${new Date(formData.checkOut).toLocaleDateString()}`
                        : 'Not selected'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-medium">{formData.guests}</span>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-xs text-gray-500">*Final pricing confirmed after consultation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Wrap the main component with Layout  
function SiwaSanctuaryWithLayout() {
  return (
    <Layout>
      <SiwaSanctuarySimple />
    </Layout>
  );
}

export default SiwaSanctuaryWithLayout;

// Keep the original export name for backward compatibility
export { SiwaSanctuarySimple };