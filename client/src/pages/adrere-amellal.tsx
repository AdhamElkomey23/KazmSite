import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, MapPin, Star, Users, Maximize2 } from 'lucide-react';

// Hero Stats Strip Component
function StatsStrip() {
  const [showFacilities, setShowFacilities] = useState(false);

  const stats = [
    { 
      number: "12", 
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
      <div className="stats-strip grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 mx-4 md:mx-8 -mt-16 relative z-10">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className={`text-center ${stat.clickable ? 'cursor-pointer hover:bg-sage-50 rounded-lg p-2 transition-colors' : ''}`}
            onClick={stat.clickable ? () => setShowFacilities(!showFacilities) : undefined}
          >
            <div className="text-3xl md:text-4xl font-semibold text-datesand-900 mb-1">
              {stat.number}
            </div>
            <div className="text-sm text-datesand-600 font-medium">
              {stat.label}
            </div>
            {stat.subtext && (
              <div className="text-xs text-datesand-500 mt-1">
                {stat.subtext}
              </div>
            )}
            {stat.dots && (
              <div className="flex justify-center gap-1 mt-2">
                {Array.from({ length: stat.dots }).map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-palmgreen-500"></div>
                ))}
              </div>
            )}
            {stat.names && (
              <div className="text-xs text-datesand-500 mt-1">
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
function RoomCard({ room }: { room: any }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden min-w-[280px] md:min-w-[320px]">
      <div className="relative">
        <img 
          src={room.image} 
          alt={room.name}
          className="w-full h-48 object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute top-4 left-4 bg-datesand-100 text-palmgreen-700 px-3 py-1 rounded-full text-sm font-medium">
          {room.type}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-datesand-900 mb-2">{room.name}</h3>
        <div className="flex items-center justify-between text-sm text-datesand-600">
          <div className="flex items-center gap-1">
            <Maximize2 className="w-4 h-4" />
            <span>{room.size}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{room.occupancy}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Rooms Carousel Component
function RoomsCarousel() {
  const rooms = [
    {
      name: "Traditional Suite",
      type: "Lake View",
      size: "45 m²",
      occupancy: "2 guests",
      image: "/attached_assets/adrerre-amelal_1751755031600.jpg"
    },
    {
      name: "Desert Villa",
      type: "Desert View",
      size: "60 m²",
      occupancy: "2-3 guests",
      image: "/attached_assets/adrerre-amelal_1751755031600.jpg"
    },
    {
      name: "Salt Lake Sanctuary",
      type: "Lake View",
      size: "55 m²",
      occupancy: "2-4 guests",
      image: "/attached_assets/adrerre-amelal_1751755031600.jpg"
    }
  ];

  return (
    <div className="mx-4 md:mx-8 mt-12">
      <h2 className="text-2xl md:text-3xl font-semibold text-datesand-900 mb-6">
        Rooms & Accommodations
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {rooms.map((room, index) => (
          <RoomCard key={index} room={room} />
        ))}
      </div>
    </div>
  );
}

export default function AdrereAmellal() {
  return (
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

      {/* Wavy Divider */}
      <div className="my-12 px-4 md:px-8">
        <svg viewBox="0 0 1200 120" className="w-full h-8 text-palmgreen-200">
          <path d="M0,60 C300,120 900,0 1200,60 L1200,0 L0,0 Z" fill="currentColor" fillOpacity="0.3"/>
        </svg>
      </div>

      {/* Rooms Carousel */}
      <RoomsCarousel />

      {/* Hotel Description */}
      <div className="mx-4 md:mx-8 mt-12 mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-datesand-900 mb-6">
            About Adrère Amellal
          </h2>
          <div className="prose prose-lg max-w-none text-datesand-700">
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
        <div className="bg-gradient-to-r from-palmgreen-600 to-palmgreen-700 rounded-2xl text-white p-6 md:p-8 text-center">
          <h3 className="text-2xl font-semibold mb-2">Ready to Experience Adrère Amellal?</h3>
          <p className="text-palmgreen-100 mb-6">Book your stay at this iconic desert sanctuary</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-palmgreen-600 px-6 py-3 rounded-lg font-semibold hover:bg-palmgreen-50 transition-colors">
              Check Availability
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Request Information
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}