import { useState } from 'react';
import { ArrowLeft, MapPin, Wifi, Car, Utensils, Waves, Star, Users, Coffee, Sparkles, Calendar, Phone, Mail, Home, TreePine, Crown } from 'lucide-react';
import { Link } from 'wouter';
import Layout from "@/components/layout/layout";
import { useToast } from "@/hooks/use-toast";
import { RequestModal } from "@/components/request-modal";

interface Room {
  id: string;
  name: string;
  subtitle: string;
  size: string;
  view: string;
  bed: string;
  capacity: string;
  description: string;
  features: string[];
  image: string;
  priceFrom: number;
  cardSize: 'small' | 'medium' | 'large' | 'xl';
}

const rooms: Room[] = [
  {
    id: "superior-pool-view",
    name: "Superior",
    subtitle: "Pool View – Elegant & Compact",
    size: "34 m²",
    view: "Pool View",
    bed: "King Bed",
    capacity: "Max: 2 Adults",
    description: "Modern room with sleek décor, overlooking the pool. Features minibar, safe, and all essential amenities for a comfortable stay.",
    features: ["Sleek décor", "Pool views", "Minibar", "Safe", "Essential amenities"],
    image: "/attached_assets/   Superior, Pool View   _1756684388470.jpg",
    priceFrom: 220,
    cardSize: 'medium'
  },
  {
    id: "family-garden-view",
    name: "Family",
    subtitle: "Garden View – Spacious Nature Retreat",
    size: "43 m²",
    view: "Garden View",
    bed: "King + Sofa Beds",
    capacity: "Max: 2 Adults + 2 Children OR 3 Adults + 1 Child",
    description: "Open-plan family-friendly room with two sofa beds and tranquil garden views, perfect for families seeking comfort and space.",
    features: ["Open-plan design", "Two sofa beds", "Garden views", "Family-friendly", "Spacious layout"],
    image: "/attached_assets/ Family, Garden View _1756684388482.jpg",
    priceFrom: 280,
    cardSize: 'large'
  },
  {
    id: "family-pool-view",
    name: "Family",
    subtitle: "Pool View – Family Fun by the Water",
    size: "43 m²",
    view: "Pool View",
    bed: "King + Sofa Beds",
    capacity: "Max: 2 Adults + 2 Children OR 3 Adults + 1 Child",
    description: "Similar to the garden view version but with refreshing pool views, offering the perfect balance of family comfort and aquatic entertainment.",
    features: ["Pool views", "Family entertainment", "Two sofa beds", "Open-plan layout", "Water activities access"],
    image: "/attached_assets/ Family, Pool View _1756684388483.jpg",
    priceFrom: 320,
    cardSize: 'medium'
  },
  {
    id: "executive-suite-sea-view",
    name: "Executive Suite",
    subtitle: "Sea View – Panoramic Luxury",
    size: "114 m²",
    view: "Sea View",
    bed: "King Bed",
    capacity: "Max: 2 Adults",
    description: "Expansive suite with private balcony, living area, luxury bathroom with Jacuzzi, and breathtaking views of the Mediterranean.",
    features: ["Private balcony", "Living area", "Jacuzzi bathroom", "Mediterranean views", "Panoramic luxury"],
    image: "/attached_assets/  Executive Suite, Sea View   _1756684388481.jpg",
    priceFrom: 850,
    cardSize: 'xl'
  }
];

function RoomCard({ room, onClick }: { room: Room, onClick: () => void }) {
  const getCardClasses = () => {
    const baseClasses = "group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105";
    
    switch (room.cardSize) {
      case 'small':
        return `${baseClasses} col-span-1 row-span-1`;
      case 'medium':
        return `${baseClasses} col-span-1 row-span-1`;
      case 'large':
        return `${baseClasses} col-span-2 row-span-1`;
      case 'xl':
        return `${baseClasses} col-span-3 row-span-1`;
      default:
        return `${baseClasses} col-span-1 row-span-1`;
    }
  };

  const getImageHeight = () => {
    switch (room.cardSize) {
      case 'xl':
        return 'h-80';
      case 'large':
        return 'h-64';
      default:
        return 'h-56';
    }
  };

  return (
    <div className={getCardClasses()} onClick={onClick}>
      <div className={`relative ${getImageHeight()} overflow-hidden`}>
        <img 
          src={room.image} 
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 text-solei-navy px-3 py-1 rounded-full text-sm font-semibold">
            From ${room.priceFrom}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4" />
            <span>{room.capacity}</span>
            <span>•</span>
            <span>{room.size}</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-serif font-bold text-solei-navy mb-1">{room.name}</h3>
        <p className="text-solei-coral font-medium text-sm mb-3">{room.subtitle}</p>
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {room.view}
          </span>
          <span>{room.size}</span>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{room.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {room.features.slice(0, room.cardSize === 'xl' ? 4 : 3).map((feature, index) => (
            <span key={index} className="bg-solei-teal/10 text-solei-teal px-3 py-1 rounded-full text-xs font-medium">
              {feature}
            </span>
          ))}
          {room.features.length > (room.cardSize === 'xl' ? 4 : 3) && (
            <span className="text-gray-400 text-xs px-2 py-1">
              +{room.features.length - (room.cardSize === 'xl' ? 4 : 3)} more
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-solei-coral">${room.priceFrom}</span>
          <span className="text-sm text-gray-500">per night</span>
        </div>
      </div>
    </div>
  );
}

function RoomModal({ room, isOpen, onClose }: { room: Room | null, isOpen: boolean, onClose: () => void }) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '1'
  });

  if (!isOpen || !room) return null;

  // Function to calculate next day date
  const getNextDay = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    date.setDate(date.getDate() + 1);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Handle check-in date change and automatically set check-out to next day
  const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checkInDate = e.target.value;
    const nextDay = getNextDay(checkInDate);
    
    setFormData(prev => ({
      ...prev,
      checkIn: checkInDate,
      checkOut: nextDay
    }));
  };

  // Handle check-out date change
  const handleCheckOutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      checkOut: e.target.value
    }));
  };

  // Handle guests change
  const handleGuestsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      guests: e.target.value
    }));
  };

  // Handle check availability
  const handleCheckAvailability = () => {
    if (!formData.checkIn || !formData.checkOut) {
      toast({
        title: "Missing Information",
        description: "Please select both check-in and check-out dates.",
        variant: "destructive",
      });
      return;
    }

    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      toast({
        title: "Invalid Dates",
        description: "Check-out date must be after check-in date.",
        variant: "destructive",
      });
      return;
    }

    // Calculate number of nights
    const checkIn = new Date(formData.checkIn);
    const checkOut = new Date(formData.checkOut);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = room.priceFrom * nights;

    toast({
      title: "Availability Confirmed!",
      description: `${room.name} is available for ${nights} night${nights > 1 ? 's' : ''} (${formData.guests} guest${formData.guests !== '1' ? 's' : ''}). Total: $${totalPrice}`,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Mobile-friendly header */}
        <div className="sticky top-0 z-10 bg-white rounded-t-xl border-b border-gray-200 px-4 py-3 flex items-center justify-between sm:hidden">
          <h2 className="text-lg font-serif font-bold text-solei-navy">{room.name}</h2>
          <button 
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-600 w-8 h-8 rounded-full flex items-center justify-center"
            data-testid="close-modal-mobile"
          >
            ×
          </button>
        </div>

        <div className="relative">
          <img src={room.image} alt={room.name} className="w-full h-64 sm:h-80 object-cover" />
          
          {/* Desktop close button */}
          <button 
            onClick={onClose}
            className="hidden sm:flex absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 w-8 h-8 rounded-full items-center justify-center"
            data-testid="close-modal-desktop"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-serif font-bold text-solei-navy mb-2" data-testid="room-name">{room.name}</h2>
              <p className="text-solei-coral font-semibold text-lg mb-4" data-testid="room-subtitle">{room.subtitle}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-solei-teal" data-testid="room-size">{room.size}</div>
                  <div className="text-sm text-gray-600">Room Size</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-solei-navy" data-testid="room-view">{room.view}</div>
                  <div className="text-sm text-gray-600">View</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-solei-navy" data-testid="room-capacity">{room.capacity}</div>
                  <div className="text-sm text-gray-600">Capacity</div>
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed" data-testid="room-description">{room.description}</p>

              <div>
                <h3 className="font-semibold text-solei-navy mb-3">Room Features</h3>
                <div className="grid grid-cols-2 gap-2">
                  {room.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-2 h-2 bg-solei-teal rounded-full"></div>
                      <span data-testid={`feature-${index}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-solei-navy text-white rounded-xl p-6">
              <h3 className="text-2xl font-serif font-bold mb-4">Book Your Stay</h3>
              
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-solei-gold" data-testid="room-price">${room.priceFrom}</span>
                  <span className="text-white/80">per night</span>
                </div>
                <p className="text-white/70 text-sm">Rates may vary by season and availability</p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Check-in Date</label>
                  <input 
                    type="date" 
                    value={formData.checkIn}
                    onChange={handleCheckInChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-solei-gold"
                    min={new Date().toISOString().split('T')[0]}
                    data-testid="input-checkin"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Check-out Date</label>
                  <input 
                    type="date" 
                    value={formData.checkOut}
                    onChange={handleCheckOutChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-solei-gold"
                    min={formData.checkIn || new Date().toISOString().split('T')[0]}
                    data-testid="input-checkout"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Guests</label>
                  <select 
                    value={formData.guests}
                    onChange={handleGuestsChange}
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-solei-gold"
                    data-testid="select-guests"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    {room.capacity.includes('Children') && (
                      <>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <button 
                onClick={handleCheckAvailability}
                className="w-full bg-solei-gold text-solei-navy py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors duration-200 mb-4"
                data-testid="button-check-availability"
              >
                Check Availability
              </button>

              <div className="text-center">
                <p className="text-white/70 text-sm mb-2">Need assistance?</p>
                <div className="flex items-center justify-center gap-4 text-sm">
                  <a href="tel:+201234567890" className="flex items-center gap-1 text-solei-gold hover:text-yellow-400" data-testid="link-call">
                    <Phone className="w-4 h-4" />
                    Call Us
                  </a>
                  <a href="mailto:reservations@jazhotels.com" className="flex items-center gap-1 text-solei-gold hover:text-yellow-400" data-testid="link-email">
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JazAlmazaBeachResort() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);

  return (
    <Layout>
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-solei-navy text-white py-4 px-6">
          <div className="max-w-7xl mx-auto flex items-center gap-4">
            <Link href="/north-coast" className="flex items-center gap-2 text-solei-gold hover:text-yellow-400 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to North Coast</span>
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative h-[60vh] bg-gradient-to-r from-red-800 via-red-700 to-orange-600 overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-6">
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                JAZ Almaza Beach Resort
              </h1>
              <p className="text-xl md:text-2xl mb-4 text-white/90">
                Elegant Comfort in Almaza Bay
              </p>
              <p className="text-lg max-w-3xl mx-auto text-white/80">
                Discover refined hospitality where sleek modern design meets Mediterranean warmth. Experience exceptional comfort with family-friendly accommodations and breathtaking sea views.
              </p>
            </div>
          </div>
        </div>

        {/* Hotel Introduction */}
        <div className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-solei-navy mb-6">
                  Modern Elegance Meets Family Comfort
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    JAZ Almaza Beach Resort combines sophisticated design with warm hospitality, creating the perfect environment for both intimate getaways and memorable family vacations.
                  </p>
                  <p>
                    From compact elegant superior rooms to expansive executive suites with panoramic Mediterranean views, every accommodation features modern amenities and thoughtful touches that ensure exceptional comfort.
                  </p>
                  <p>
                    Experience the beauty of Almaza Bay with accommodations designed for every traveler - from couples seeking romantic pool views to families enjoying spacious layouts with garden or pool perspectives.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-red-50 p-6 rounded-xl text-center">
                  <Crown className="w-8 h-8 text-red-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-solei-navy mb-2">JAZ Hospitality</h4>
                  <p className="text-sm text-gray-600">Refined service excellence</p>
                </div>
                <div className="bg-solei-teal/10 p-6 rounded-xl text-center">
                  <Waves className="w-8 h-8 text-solei-teal mx-auto mb-3" />
                  <h4 className="font-semibold text-solei-navy mb-2">Almaza Bay</h4>
                  <p className="text-sm text-gray-600">Prime beachfront location</p>
                </div>
                <div className="bg-solei-coral/10 p-6 rounded-xl text-center">
                  <Users className="w-8 h-8 text-solei-coral mx-auto mb-3" />
                  <h4 className="font-semibold text-solei-navy mb-2">Family-Friendly</h4>
                  <p className="text-sm text-gray-600">Spacious accommodations</p>
                </div>
                <div className="bg-orange-50 p-6 rounded-xl text-center">
                  <Home className="w-8 h-8 text-orange-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-solei-navy mb-2">Modern Comfort</h4>
                  <p className="text-sm text-gray-600">Contemporary amenities</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rooms & Suites */}
        <div className="bg-gray-50 py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-solei-navy mb-4">
                Refined Accommodations
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From elegant compact rooms to luxurious executive suites, each accommodation combines modern design with exceptional comfort and stunning views.
              </p>
            </div>

            {/* Custom Grid Layout for 4 rooms */}
            <div className="grid grid-cols-3 gap-6 auto-rows-auto">
              {/* First row: Superior + Family Garden View (spans 2 columns) */}
              <RoomCard 
                room={rooms[0]} 
                onClick={() => setSelectedRoom(rooms[0])} 
              />
              <RoomCard 
                room={rooms[1]} 
                onClick={() => setSelectedRoom(rooms[1])} 
              />
              
              {/* Second row: Family Pool View + empty space for visual balance */}
              <RoomCard 
                room={rooms[2]} 
                onClick={() => setSelectedRoom(rooms[2])} 
              />
              <div></div>
              
              {/* Executive Suite spans full width on its own row */}
              <RoomCard 
                room={rooms[3]} 
                onClick={() => setSelectedRoom(rooms[3])} 
              />
            </div>
          </div>
        </div>

        {/* Resort Amenities */}
        <div className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-solei-navy mb-4">
                Resort Excellence
              </h2>
              <p className="text-xl text-gray-600">Premium amenities designed for sophisticated travelers</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Wifi, name: "High-Speed WiFi", desc: "Complimentary internet access" },
                { icon: Car, name: "Secure Parking", desc: "Protected vehicle storage" },
                { icon: Waves, name: "Pool & Beach", desc: "Multiple aquatic experiences" },
                { icon: Utensils, name: "Gourmet Dining", desc: "International cuisine excellence" },
                { icon: Sparkles, name: "Luxury Spa", desc: "Rejuvenating wellness treatments" },
                { icon: TreePine, name: "Landscaped Gardens", desc: "Beautifully maintained grounds" },
                { icon: Calendar, name: "Event Facilities", desc: "Professional meeting spaces" },
                { icon: Star, name: "JAZ Service", desc: "Attentive guest care" }
              ].map((amenity, index) => (
                <div key={index} className="text-center p-4">
                  <amenity.icon className="w-8 h-8 text-solei-teal mx-auto mb-3" />
                  <h4 className="font-semibold text-solei-navy mb-2">{amenity.name}</h4>
                  <p className="text-sm text-gray-600">{amenity.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact & Location */}
        <div className="bg-solei-navy text-white py-16 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Experience JAZ Hospitality
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Discover refined comfort at JAZ Almaza Beach Resort
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <MapPin className="w-8 h-8 text-solei-gold mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Location</h4>
                <p className="text-white/80">Almaza Bay<br />North Coast, Egypt</p>
              </div>
              <div>
                <Phone className="w-8 h-8 text-solei-gold mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Reservations</h4>
                <p className="text-white/80">+20 123 456 7890<br />Available 24/7</p>
              </div>
              <div>
                <Mail className="w-8 h-8 text-solei-gold mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Email</h4>
                <p className="text-white/80">reservations@jazhotels.com<br />almaza@jazhotels.com</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setShowRequestModal(true)}
                className="bg-solei-gold text-solei-navy px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors duration-200"
                data-testid="button-send-request"
              >
                Send a Request
              </button>
              <a 
                href="https://www.jazhotels.com/hoteldetail/30-egypt-almaza-bay-jaz-almaza-beach-resort-almaza-ba" 
                target="_blank" 
                rel="noopener noreferrer"
                className="border border-solei-gold text-solei-gold px-8 py-3 rounded-full font-semibold hover:bg-solei-gold hover:text-solei-navy transition-colors duration-200"
              >
                Visit Website
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Room Modal */}
      <RoomModal 
        room={selectedRoom} 
        isOpen={!!selectedRoom} 
        onClose={() => setSelectedRoom(null)} 
      />

      {/* Request Modal */}
      <RequestModal 
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        hotelName="JAZ Almaza Beach Resort"
        hotelEmail="reservations@jazhotels.com"
      />
    </Layout>
  );
}