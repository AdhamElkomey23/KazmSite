import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, MapPin, Star, Users, Maximize2, X } from 'lucide-react';
import { VisualJourneyGallery } from '@/components/visual-journey-gallery';
import Layout from "@/components/layout/layout";
import { RequestModal } from '@/components/request-modal';

// Sample gallery images data
const galleryImages = [
  {
    id: '1',
    src: '/attached_assets/adrerre-amelal_1751755031600.jpg',
    alt: 'Adrère Amellal at sunset',
    mood: 'sunset' as const,
    location: 'Salt Lake',
    caption: 'Golden hour over the therapeutic salt waters',
    experience: {
      title: 'Sunset Lake Experience',
      action: 'Book sunset session'
    },
    size: 'large' as const
  },
  {
    id: '2',
    src: '/attached_assets/salt-lake_1752975614632.jpg',
    alt: 'Natural salt lake with guests floating',
    mood: 'day' as const,
    location: 'Salt Lake',
    caption: 'Guests enjoying the therapeutic turquoise salt waters in the pristine desert',
    experience: {
      title: 'Salt Lake Float Therapy',
      action: 'Book float session'
    },
    size: 'medium' as const
  },
  {
    id: '3',
    src: '/attached_assets/exteriors-of-the-lodge_1752958525748.jpeg',
    alt: 'Lodge exterior views',
    mood: 'day' as const,
    location: 'Exterior',
    caption: 'Stunning exterior views of the traditional desert lodge',
    experience: {
      title: 'Architecture Tour',
      action: 'Explore exteriors'
    },
    size: 'medium' as const
  },
  {
    id: '4',
    src: '/attached_assets/sunrise-meditation.jpg',
    alt: 'Sunrise Meditation',
    mood: 'dawn' as const,
    location: 'Desert Dunes',
    caption: 'Sunrise meditation sessions in the tranquil desert at dawn',
    experience: {
      title: 'Sunrise Meditation',
      action: 'Book sunrise meditation add-on'
    },
    size: 'small' as const
  },
  {
    id: '5',
    src: '/attached_assets/candlelit-dinner-indoor_1752959631119.jpg',
    alt: 'Indoor candlelit dining',
    mood: 'firelight' as const,
    location: 'Restaurant',
    caption: 'Intimate earth-brick dining hall illuminated by candlelight',
    experience: {
      title: 'Candlelit Dinner',
      action: 'Reserve indoor dining'
    },
    size: 'medium' as const
  },
  {
    id: '10',
    src: '/attached_assets/candlelit-dinner-outdoor_1752959631145.jpg',
    alt: 'Desert candlelit dinner',
    mood: 'firelight' as const,
    location: 'Desert Cliffs',
    caption: 'Romantic dinner under stars among ancient limestone formations',
    experience: {
      title: 'Desert Dinner',
      action: 'Book outdoor experience'
    },
    size: 'medium' as const
  },
  {
    id: '11',
    src: '/attached_assets/private-dinner_1752959631145.jpg',
    alt: 'Private candlelit sanctuary',
    mood: 'firelight' as const,
    location: 'Private Cave',
    caption: 'Exclusive private dining in carved limestone sanctuary',
    experience: {
      title: 'Private Cave Dinner',
      action: 'Reserve private dining'
    },
    size: 'small' as const
  },
  {
    id: '12',
    src: '/attached_assets/firelight_1752960643641.jpg',
    alt: 'Desert campfire with Shali Fortress',
    mood: 'firelight' as const,
    location: 'Shali Fortress View',
    caption: 'Magical evening campfire with the ancient Shali Fortress glowing in the distance',
    experience: {
      title: 'Desert Campfire Evening',
      action: 'Book campfire experience'
    },
    size: 'large' as const
  },
  {
    id: '13',
    src: '/attached_assets/siwa-desert-at-night_1752963245791.jpg',
    alt: 'Milky Way over desert arch',
    mood: 'stars' as const,
    location: 'Desert Arch',
    caption: 'Spectacular Milky Way galaxy visible through natural stone arch in pristine desert skies',
    experience: {
      title: 'Night Sky Photography',
      action: 'Book stargazing tour'
    },
    size: 'large' as const
  },
  {
    id: '14',
    src: '/attached_assets/stargazing_1752963245806.jpg',
    alt: 'Desert stargazing experience',
    mood: 'stars' as const,
    location: 'Night Sky',
    caption: 'Immersive stargazing experience under the brilliant desert sky',
    experience: {
      title: 'Stargazing Experience',
      action: 'Add stargazing pack'
    },
    size: 'medium' as const
  },
  {
    id: '7',
    src: '/attached_assets/lodge-buiilding_1752958525768.jpg',
    alt: 'Traditional lodge building',
    mood: 'day' as const,
    location: 'Architecture',
    caption: 'Authentic earth-brick architecture against limestone cliffs',
    experience: {
      title: 'Architecture Heritage',
      action: 'Explore buildings'
    },
    size: 'small' as const
  },
  {
    id: '8',
    src: '/attached_assets/lodge-pool_1752958525769.jpg',
    alt: 'Lodge pool sanctuary',
    mood: 'day' as const,
    location: 'Pool Area',
    caption: 'Tranquil pool area surrounded by ancient palms',
    experience: {
      title: 'Pool Relaxation',
      action: 'Book pool access'
    },
    size: 'small' as const
  },
  {
    id: '9',
    src: '/attached_assets/morning-arond-the-pool_1752958525770.jpg',
    alt: 'Morning pool activities',
    mood: 'day' as const,
    location: 'Pool Activities',
    caption: 'Guests enjoying the therapeutic salt waters',
    experience: {
      title: 'Salt Pool Therapy',
      action: 'Join wellness program'
    },
    size: 'small' as const
  },
  {
    id: '15',
    src: '/attached_assets/breakfast-in-open-air_1752965065508.png',
    alt: 'Open-air breakfast terrace',
    mood: 'day' as const,
    location: 'Breakfast Terrace',
    caption: 'Morning breakfast on the terrace with panoramic salt lake views',
    experience: {
      title: 'Terrace Dining',
      action: 'Reserve breakfast table'
    },
    size: 'large' as const
  }
];

// Hero Stats Strip Component
function StatsStrip() {
  const [showFacilities, setShowFacilities] = useState(false);

  const stats = [
    { 
      number: "45", 
      label: "Rooms", 
      subtext: "Salt Lake Views" 
    },
    { 
      number: "3", 
      label: "Accommodation Types", 
      dots: 3 
    },
    { 
      number: "2", 
      label: "Restaurants & Bars", 
      names: ["Desert Cuisine", "Oasis Lounge"] 
    },
    { 
      number: "1", 
      label: "Natural Pool", 
      subtext: "Salt Lake Access" 
    },
    { 
      number: "+8", 
      label: "Signature Facilities", 
      clickable: true 
    }
  ];

  const facilities = [
    { icon: "🧘", label: "Yoga Pavilion" },
    { icon: "🌊", label: "Salt Lake Access" },
    { icon: "🍽️", label: "Organic Cuisine" },
    { icon: "⭐", label: "Stargazing Deck" },
    { icon: "🏛️", label: "Desert Spa" },
    { icon: "🚶", label: "Desert Walks" },
    { icon: "🏺", label: "Cultural Tours" },
    { icon: "🌅", label: "Sunrise Meditation" }
  ];

  return (
    <>
      <div className="stats-strip grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 bg-travel-sand/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 mx-4 md:mx-8 -mt-16 relative z-10">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className={`text-center ${stat.clickable ? 'cursor-pointer hover:bg-travel-sand rounded-lg p-2 transition-all duration-200 hover:-translate-y-1' : ''}`}
            onClick={stat.clickable ? () => setShowFacilities(!showFacilities) : undefined}
          >
            <div className="text-3xl md:text-4xl font-semibold text-travel-navy mb-1">
              {stat.number}
            </div>
            <div className="text-sm text-travel-navy/70 font-medium">
              {stat.label}
            </div>
            {stat.subtext && (
              <div className="text-xs text-travel-navy/60 mt-1">
                {stat.subtext}
              </div>
            )}
            {stat.dots && (
              <div className="flex justify-center gap-1 mt-2">
                {Array.from({ length: stat.dots }).map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-travel-teal"></div>
                ))}
              </div>
            )}
            {stat.names && (
              <div className="text-xs text-travel-navy/60 mt-1">
                {stat.names.join(" • ")}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Facilities Grid */}
      {showFacilities && (
        <div className="mx-4 md:mx-8 mt-6 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-datesand-900 mb-4">Resort Facilities</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {facilities.map((facility, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 bg-datesand-100 rounded-full flex items-center justify-center text-2xl mb-2 mx-auto shadow-inner">
                  {facility.icon}
                </div>
                <div className="text-sm text-datesand-700">{facility.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// Room Card Component
function RoomCard({ room, onClick }: { room: any; onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        <img 
          src={room.image} 
          alt={room.name}
          className="w-full h-64 md:h-96 object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/30 to-black/60"></div>
        <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6 text-white">
          <h3 className="text-xl md:text-3xl font-semibold mb-1 md:mb-2">{room.name}</h3>
          <div className="text-sm md:text-base text-white/90 mb-1 md:mb-2">
            {room.description}
          </div>
          <div className="text-sm md:text-base text-white/90 mb-2 md:mb-3">
            Size: {room.size} • Max: {room.occupancy}
          </div>
          <div className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-3">
            {room.price} <span className="text-xs md:text-sm font-normal">per night</span>
          </div>
          <button className="bg-travel-teal text-white px-4 py-2 md:px-8 md:py-3 rounded-lg font-medium hover:bg-travel-navy transition-colors text-sm md:text-lg">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

// Room Modal Component
function RoomModal({ room, isOpen, onClose }: { room: any; isOpen: boolean; onClose: () => void }) {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleBookingRequest = () => {
    setShowBookingForm(true);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setShowBookingForm(false);
      onClose();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-travel-navy mb-2">Booking Request Sent!</h3>
          <p className="text-travel-navy/80 mb-4">
            Thank you for your interest in {room.name}. Our team will contact you within 24 hours to confirm your booking and arrange payment.
          </p>
          <p className="text-sm text-travel-navy/60">
            You'll receive a confirmation email shortly.
          </p>
        </div>
      </div>
    );
  }

  if (showBookingForm) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-travel-navy">Book {room.name}</h2>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmitBooking} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-travel-navy mb-2">First Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-travel-navy mb-2">Last Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-travel-navy mb-2">Email</label>
                <input 
                  type="email" 
                  required 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-travel-navy mb-2">Phone</label>
                <input 
                  type="tel" 
                  required 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-travel-navy mb-2">Check-in Date</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-travel-navy mb-2">Check-out Date</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-travel-navy mb-2">Number of Guests</label>
                <select 
                  required 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                >
                  <option value="">Select guests</option>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-travel-navy mb-2">Special Requests (Optional)</label>
                <textarea 
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-transparent"
                  placeholder="Any special requirements or requests..."
                />
              </div>
              
              <div className="bg-travel-sand/20 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-travel-navy">Room Rate:</span>
                  <span className="text-xl font-bold text-travel-navy">{room.price}/night</span>
                </div>
                <p className="text-sm text-travel-navy/70 mt-2">
                  Final pricing and payment will be confirmed by our team
                </p>
              </div>
              
              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowBookingForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-travel-teal text-white px-6 py-3 rounded-lg font-semibold hover:bg-travel-navy transition-colors"
                >
                  Send Booking Request
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="relative">
          <img 
            src={room.image} 
            alt={room.name}
            className="w-full h-80 object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 md:p-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-travel-navy mb-3 md:mb-4">{room.name}</h2>
          <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
            <p className="text-travel-navy/80 text-base md:text-lg">
              {room.description}
            </p>
            <p className="text-travel-navy/80 text-sm md:text-base">
              <span className="font-medium">Size:</span> {room.size} • <span className="font-medium">Max:</span> {room.occupancy}
            </p>
            <div className="text-2xl md:text-3xl font-bold text-travel-navy">
              {room.price} <span className="text-base md:text-lg font-normal text-travel-navy/80">per night</span>
            </div>
          </div>
          <button 
            onClick={handleBookingRequest}
            className="bg-travel-teal text-white px-6 py-3 md:px-8 md:py-3 rounded-lg font-semibold hover:bg-travel-navy transition-colors text-base md:text-lg w-full"
          >
            REQUEST BOOKING
          </button>
        </div>
      </div>
    </div>
  );
}

// Restaurants & Bars Component
function RestaurantsSection() {
  const restaurants = [
    {
      name: "Desert Cuisine",
      type: "Main Restaurant",
      description: "Authentic Siwan dishes prepared with organic ingredients from our gardens",
      features: ["Organic Ingredients", "Traditional Recipes", "Garden-to-Table", "Sunset Dining"]
    },
    {
      name: "Oasis Lounge",
      type: "Bar & Lounge",
      description: "Relaxing evening atmosphere with traditional teas and refreshments",
      features: ["Herbal Teas", "Local Beverages", "Stargazing Terrace", "Cultural Music"]
    }
  ];

  return (
    <div className="mx-4 md:mx-8 mt-8 md:mt-12">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-datesand-900 mb-4 md:mb-6">
        Restaurants & Bars
      </h2>
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        {restaurants.map((restaurant, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
            <h3 className="text-lg md:text-xl font-semibold text-datesand-900 mb-2">{restaurant.name}</h3>
            <div className="text-xs md:text-sm text-palmgreen-600 font-medium mb-2 md:mb-3">{restaurant.type}</div>
            <p className="text-datesand-700 mb-3 md:mb-4 text-sm md:text-base">{restaurant.description}</p>
            <div className="flex flex-wrap gap-2">
              {restaurant.features.map((feature, idx) => (
                <span key={idx} className="text-xs bg-palmgreen-100 text-palmgreen-700 px-2 py-1 md:px-3 md:py-1 rounded-full">
                  {feature}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Natural Pool Section
function NaturalPoolSection() {
  return (
    <div className="mx-4 md:mx-8 mt-8 md:mt-12">
      <div className="bg-gradient-to-r from-travel-teal to-travel-navy rounded-2xl overflow-hidden shadow-xl">
        <div className="md:flex">
          <div className="md:w-1/2 p-4 md:p-8 text-white">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-3 md:mb-4 text-travel-sand">
              Natural Salt Lake Access
            </h2>
            <p className="text-base md:text-lg mb-4 md:mb-6 text-travel-sand/90">
              Experience the therapeutic benefits of Siwa's ancient salt lake, renowned for its healing properties and buoyant waters.
            </p>
            <div className="space-y-2 md:space-y-3">
              <div className="flex items-center gap-3 text-travel-sand/90">
                <div className="w-2 h-2 bg-travel-sand rounded-full"></div>
                <span className="text-sm md:text-base">Therapeutic mineral waters</span>
              </div>
              <div className="flex items-center gap-3 text-travel-sand/90">
                <div className="w-2 h-2 bg-travel-sand rounded-full"></div>
                <span className="text-sm md:text-base">Natural buoyancy experience</span>
              </div>
              <div className="flex items-center gap-3 text-travel-sand/90">
                <div className="w-2 h-2 bg-travel-sand rounded-full"></div>
                <span className="text-sm md:text-base">Sunset meditation sessions</span>
              </div>
              <div className="flex items-center gap-3 text-travel-sand/90">
                <div className="w-2 h-2 bg-travel-sand rounded-full"></div>
                <span className="text-sm md:text-base">Guided wellness activities</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 h-48 md:h-64 lg:h-auto">
            <img 
              src="/attached_assets/natural-salt-lake-access.jpg" 
              alt="Natural Salt Lake" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Signature Facilities Expanded
function SignatureFacilitiesSection() {
  const facilities = [
    { icon: "🧘", label: "Yoga Pavilion", description: "Morning and evening sessions overlooking the salt lake" },
    { icon: "🌊", label: "Salt Lake Access", description: "Direct access to therapeutic mineral waters" },
    { icon: "🍽️", label: "Organic Cuisine", description: "Farm-to-table dining with locally sourced ingredients" },
    { icon: "⭐", label: "Stargazing Deck", description: "Astronomy sessions under pristine desert skies" },
    { icon: "🏛️", label: "Desert Spa", description: "Traditional treatments using local herbs and minerals" },
    { icon: "🚶", label: "Desert Walks", description: "Guided exploration of ancient oasis trails" },
    { icon: "🏺", label: "Cultural Tours", description: "Visits to historic sites and local Berber communities" },
    { icon: "🌅", label: "Sunrise Meditation", description: "Dawn wellness sessions in serene natural settings" },
    { icon: "🏊", label: "Natural Swimming", description: "Swimming in crystal-clear freshwater springs" },
    { icon: "🎨", label: "Craft Workshops", description: "Learn traditional Siwan handicrafts and pottery" }
  ];

  return (
    <div className="mx-4 md:mx-8 mt-12">
      <div className="bg-travel-sand/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-travel-sand">
        <h2 className="text-2xl md:text-3xl font-semibold text-travel-navy mb-8 text-center">
          Signature Facilities & Experiences
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {facilities.map((facility, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-12 h-12 bg-travel-sand rounded-full flex items-center justify-center text-xl mb-3 mx-auto shadow-inner group-hover:shadow-lg group-hover:scale-105 transition-all duration-200 hover:-translate-y-1">
                {facility.icon}
              </div>
              <h3 className="text-sm font-semibold text-travel-navy mb-2">{facility.label}</h3>
              <p className="text-xs text-travel-navy/70 leading-relaxed">{facility.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Rooms Grid Component
function RoomsGrid({ onRoomBooking }: { onRoomBooking: (roomName: string) => void }) {

  const rooms = [
    {
      name: "Single Desert Rooms",
      type: "Desert View",
      size: "60 m²",
      occupancy: "2 Adults",
      price: "$840",
      description: "A 60 m² handcrafted retreat for 2 adults, perfectly positioned for sunrise meditation sessions",
      image: "/attached_assets/single-desert-room.jpg"
    },
    {
      name: "Double Desert Rooms",
      type: "Desert View",
      size: "100 m²",
      occupancy: "4 Adults & 2 Children",
      price: "$1045",
      description: "A 100 m² suite with traditional earth-brick design and authentic Siwan atmosphere",
      image: "/attached_assets/Double Desert Rooms_1752964271502.png"
    },
    {
      name: "Special Desert Rooms",
      type: "Desert View",
      size: "150 m²",
      occupancy: "2 Adults, 2 Children",
      price: "$1845",
      description: "Spacious at 150 m². This room welcomes two adults and two children, with open space to breathe and unwind under the desert sky.",
      image: "/attached_assets/IMG_3390 Special Desert Rooms_1763598486563.jpeg"
    }
  ];

  const handleRoomClick = (room: any) => {
    onRoomBooking(room.name);
  };


  return (
    <div className="mx-4 md:mx-8 mt-8 md:mt-12">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-travel-navy mb-4 md:mb-8">
        Rooms & Accommodations
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
        {rooms.map((room, index) => (
          <RoomCard 
            key={index} 
            room={room} 
            onClick={() => handleRoomClick(room)}
          />
        ))}
      </div>
      
    </div>
  );
}

export default function AdrereAmellal() {
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<string | null>(null);
  
  const handleBookExperience = (experienceTitle: string) => {
    // Handle booking experience - could integrate with booking system
    console.log('Booking experience:', experienceTitle);
    // For now, just show an alert or redirect to booking form
    alert(`Booking request for: ${experienceTitle}`);
  };

  const handleRoomBooking = (roomName: string) => {
    setSelectedRoomForBooking(roomName);
    setIsRequestModalOpen(true);
  };
  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-datesand-50 to-white">
      {/* Navigation */}
      <nav className="relative z-20 p-4 md:p-6">
        <Link 
          href="/siwa-sanctuary" 
          className="inline-flex items-center gap-2 text-datesand-700 hover:text-palmgreen-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Siwa Hotels</span>
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img 
          src="/attached_assets/adrerre-amelal_1751755031600.jpg"
          alt="Adrère Amellal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Hotel Info Overlay */}
        <div className="absolute bottom-8 left-4 md:left-8 right-4 md:right-8 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-2">Adrère Amellal</h1>
          <p className="text-lg md:text-xl text-white/90 mb-4">
            Iconic earth-brick ecolodge on shimmering salt lake
          </p>
          <div className="flex items-center gap-2 text-white/80">
            <MapPin className="w-4 h-4" />
            <span>Siwa Oasis, Egypt</span>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <StatsStrip />

      {/* Rooms Grid */}
      <RoomsGrid onRoomBooking={handleRoomBooking} />

      {/* Wavy Divider */}
      <div className="my-12 px-4 md:px-8">
        <svg viewBox="0 0 1200 120" className="w-full h-8 text-palmgreen-200">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,0 L0,0 Z" fill="currentColor" fillOpacity="0.3"/>
        </svg>
      </div>

      {/* Signature Facilities */}
      <SignatureFacilitiesSection />

      {/* Wavy Divider */}
      <div className="my-12 px-4 md:px-8">
        <svg viewBox="0 0 1200 120" className="w-full h-6 text-saltlake-200">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,0 L0,0 Z" fill="currentColor" fillOpacity="0.4"/>
        </svg>
      </div>

      {/* Restaurants & Bars */}
      <RestaurantsSection />

      {/* Wavy Divider */}
      <div className="my-12 px-4 md:px-8">
        <svg viewBox="0 0 1200 120" className="w-full h-6 text-palmgreen-200">
          <path d="M0,60 C300,0 900,120 1200,60 L1200,120 L0,120 Z" fill="currentColor" fillOpacity="0.3"/>
        </svg>
      </div>

      {/* Natural Pool Section */}
      <NaturalPoolSection />

      {/* Visual Journey Gallery */}
      <VisualJourneyGallery 
        images={galleryImages} 
        onBookExperience={handleBookExperience}
        hotelName="Adrère Amellal"
        hotelDescription="Sunrise over the salt lake, candlelit courtyards, star-drenched nights—explore Adrère Amellal through images that capture its soul. Tap any photo to learn more or add to your stay."
      />

      {/* Hotel Description */}
      <div className="mx-4 md:mx-8 mt-12 mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-amber-200">
          <h2 className="text-2xl md:text-3xl font-semibold text-travel-navy mb-6">
            About Adrère Amellal
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700">
            <p className="mb-4">
              Nestled on the shores of Siwa's ancient salt lake, Adrère Amellal stands as a testament to sustainable luxury and authentic desert hospitality. This remarkable ecolodge, built entirely from traditional earth-brick construction, offers an unparalleled connection to the natural rhythms of the oasis.
            </p>
            <p className="mb-4">
              Each accommodation is thoughtfully designed to blend seamlessly with the desert landscape while providing modern comfort. The lodge operates without electricity, instead utilizing solar power and candlelight to create an atmosphere of serene tranquility under the star-filled Saharan sky.
            </p>
            <p>
              Experience the healing properties of the salt lake, savor organic cuisine grown in the oasis gardens, and embark on guided explorations of this ancient landscape where Berber culture has thrived for millennia.
            </p>
          </div>
        </div>
      </div>

      {/* Booking CTA */}
      <div className="mx-4 md:mx-8 mb-12">
        <div className="bg-travel-teal text-white p-6 md:p-8 text-center rounded-2xl shadow-xl">
          <h3 className="text-2xl font-semibold mb-2">Ready to Experience Adrère Amellal?</h3>
          <p className="mb-6">Book your stay at this iconic desert sanctuary</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="bg-white text-travel-teal px-6 py-3 rounded-lg font-semibold hover:bg-travel-sand transition-all duration-200 shadow-md"
              onClick={() => setIsRequestModalOpen(true)}
              data-testid="button-submit-request"
            >
              Submit a Request
            </button>
            <button 
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-200"
              onClick={() => window.open('https://www.adrereamellal.com/adrere/', '_blank')}
              data-testid="button-visit-website"
            >
              Visit Website
            </button>
          </div>
        </div>
      </div>
    </div>
      <RequestModal
        isOpen={isRequestModalOpen}
        onClose={() => {
          setIsRequestModalOpen(false);
          setSelectedRoomForBooking(null);
        }}
        hotelName={`Adrère Amellal${selectedRoomForBooking ? ` - ${selectedRoomForBooking}` : ''}`}
        hotelEmail="reservations@adrereamellal.com"
      />
    </Layout>
  );
}