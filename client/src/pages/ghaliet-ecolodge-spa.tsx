import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Star, Wifi, Car, TreePine, Dumbbell, Users, Utensils, MapPin, Phone, Mail, Globe, Clock, CheckCircle, Heart, Leaf, Sparkles, X } from "lucide-react";
import Layout from "@/components/layout/layout";
import { useToast } from "@/hooks/use-toast";
import { RequestModal } from '@/components/request-modal';

// Import room images
import deluxeDoubleRoom from "@assets/deluxe-double-room_1753549987539.jpg";
import standardTwinRoom from "@assets/standard-twin-room_1753549987553.jpg";
import tripleRoom from "@assets/triple-room_1753549987554.jpg";
import lodgeExteriors from "@assets/lodge-exteriors_1753549987552.jpg";
import poolViewBuilding from "@assets/pool-view-building_1753549987553.jpg";

interface Room {
  id: string;
  name: string;
  type: string;
  description: string;
  features: string[];
  image: string;
  priceRange: string;
  maxGuests: number;
}

const rooms: Room[] = [
  {
    id: "deluxe-double",
    name: "Deluxe Double Room",
    type: "Deluxe",
    description: "Spacious eco-luxe room with traditional Siwan architecture, featuring extra-long beds, garden views, and private patio surrounded by date palms.",
    features: [
      "King-size bed with premium linens",
      "Private garden patio",
      "Traditional salt brick construction", 
      "Air conditioning & ceiling fan",
      "Garden views",
      "Private bathroom with natural spring water",
      "Handcrafted local furnishings",
      "Eco-friendly amenities"
    ],
    image: deluxeDoubleRoom,
    priceRange: "$180-220",
    maxGuests: 2
  },
  {
    id: "standard-twin",
    name: "Standard Twin Room", 
    type: "Standard",
    description: "Comfortable twin accommodation with authentic Siwan design, perfect for friends or family sharing, featuring garden access and traditional décor.",
    features: [
      "Two comfortable single beds",
      "Garden access",
      "Traditional palm wood furniture",
      "Air conditioning",
      "Shared terrace areas",
      "Private bathroom",
      "Local textile décor",
      "Peaceful garden setting"
    ],
    image: standardTwinRoom,
    priceRange: "$120-160",
    maxGuests: 2
  },
  {
    id: "triple-room",
    name: "Standard Triple Room",
    type: "Family",
    description: "Spacious family room accommodating three guests, featuring traditional architecture with modern comfort and direct garden access.",
    features: [
      "Three comfortable beds",
      "Family-friendly layout",
      "Direct garden access",
      "Air conditioning & natural ventilation",
      "Traditional salt brick walls",
      "Private bathroom",
      "Local handicraft décor",
      "Palm grove views"
    ],
    image: tripleRoom,
    priceRange: "$160-200",
    maxGuests: 3
  }
];

const galleryImages = [
  {
    id: "pool-view",
    title: "Peaceful Gardens",
    description: "Swimming pool surrounded by lush palm groves",
    image: poolViewBuilding
  },
  {
    id: "lodge-exterior",
    title: "Desert Architecture", 
    description: "Traditional Siwan design with modern comfort",
    image: lodgeExteriors
  },
  {
    id: "deluxe-room",
    title: "Authentic Interiors",
    description: "Handcrafted furnishings and local textiles",
    image: deluxeDoubleRoom
  },
  {
    id: "twin-room",
    title: "Comfortable Accommodation",
    description: "Traditional décor with garden access",
    image: standardTwinRoom
  },
  {
    id: "triple-room", 
    title: "Family-Friendly Spaces",
    description: "Spacious rooms for group travelers",
    image: tripleRoom
  }
];

export default function GhalietEcolodgeSpa() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const handleBookRoom = (room?: Room) => {
    if (room) {
      setSelectedRoom(room);
    }
    setBookingModalOpen(true);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${lodgeExteriors})` }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
          
          <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
            <div className="mb-6">
              <div className="flex items-center justify-center gap-1 mb-4">
                {[1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2 text-lg font-medium">4-Star Ecolodge & Spa</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Ghaliet Ecolodge & Spa
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
                A holistic wellness retreat nestled in the heart of Siwa Oasis, where ancient healing traditions meet modern spa luxury
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => setIsRequestModalOpen(true)}
                data-testid="button-submit-request"
              >
                Submit a Request
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white bg-white/10 hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold rounded-full shadow-lg transition-all duration-300"
                onClick={() => window.location.href = '/experiences-new'}
                data-testid="button-explore-experiences"
              >
                Explore Experiences
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Wellness Sanctuary in the Desert
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Nestled just 3 km from Siwa town, Ghaliet Ecolodge & Spa offers an immersive wellness experience surrounded by date palms, natural springs, and the tranquil beauty of the desert oasis.
                  </p>
                  <p>
                    Our 4-star ecolodge combines sustainable luxury with holistic healing, featuring approximately 12 cozy rooms, each with garden views and private patios, designed for ultimate rejuvenation and cultural connection.
                  </p>
                  <p>
                    Experience the perfect blend of traditional Siwan hospitality and modern spa treatments, all while being within walking distance of iconic sites like the Temple of Umm Ubeydah and the Oracle of Alexander.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600">9.0</div>
                    <div className="text-gray-600">Guest Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600">12</div>
                    <div className="text-gray-600">Garden Rooms</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img 
                  src={poolViewBuilding} 
                  alt="Ghaliet Ecolodge pool and gardens" 
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center gap-3">
                    <Leaf className="w-8 h-8 text-green-600" />
                    <div>
                      <div className="font-semibold text-gray-900">Eco-Certified</div>
                      <div className="text-gray-600 text-sm">Sustainable Tourism</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Wellness & Amenities */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Wellness & Amenities
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience holistic healing with our comprehensive spa treatments and recreational facilities
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-lg transition-shadow">
                <Sparkles className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Spa Treatments</h3>
                <p className="text-gray-600">Aromatherapy, oxygen therapy, and traditional healing treatments in peaceful settings</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">🏊</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Outdoor Pool</h3>
                <p className="text-gray-600">Refreshing swimming pool surrounded by palm groves and gardens</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow">
                <Utensils className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Fusion Dining</h3>
                <p className="text-gray-600">Fresh, fusion-style meals with vegetarian and local options in outdoor settings</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 hover:shadow-lg transition-shadow">
                <Dumbbell className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Fitness Center</h3>
                <p className="text-gray-600">Small fitness facility for maintaining wellness routines</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 hover:shadow-lg transition-shadow">
                <TreePine className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Garden Lounges</h3>
                <p className="text-gray-600">Shared lounges and picnic areas under palms for reading and reflection</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 hover:shadow-lg transition-shadow">
                <Car className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Concierge Services</h3>
                <p className="text-gray-600">Free parking, bicycle rental, and multilingual staff assistance</p>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Experience Gallery
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover the tranquil beauty and wellness atmosphere of Ghaliet Ecolodge & Spa
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {galleryImages.map((item) => (
                <div key={item.id} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rooms Section */}
        <section id="rooms" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Wellness Accommodations
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose from our thoughtfully designed rooms, each offering garden views and traditional comfort
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {rooms.map((room) => (
                <div key={room.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
                  <div className="relative overflow-hidden">
                    <img 
                      src={room.image} 
                      alt={room.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-900">
                      {room.type}
                    </div>
                    <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {room.priceRange}/night
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{room.description}</p>

                    <div className="space-y-2 mb-6">
                      {room.features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>Up to {room.maxGuests} guests</span>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-lg"
                      onClick={() => handleBookRoom(room)}
                    >
                      Book This Room
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Contact */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Perfect Location for Wellness & Exploration
                </h2>
                <div className="space-y-4 text-gray-700 mb-8">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                    <span>Just 3 km from Siwa town center, surrounded by date palms and natural springs</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                    <span>Walking distance to Temple of Umm Ubeydah, Hill of the Dead, and Oracle of Alexander</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                    <span>Peaceful garden setting ideal for relaxation and cultural connection</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-lg font-semibold mb-4">Check-in Information</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>Check-in: After 2:00 PM</div>
                    <div>Check-out: By 12:00 PM</div>
                    <div>Payment: EGP cash accepted at property</div>
                    <div>Languages: Multilingual staff available</div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-amber-600" />
                    Contact Information
                  </h3>
                  <div className="space-y-3 text-gray-600">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span>reservations@ghaliet-ecolodge.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>+20 46 460 1299</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-gray-400" />
                      <span>www.ghaliet-ecolodge.com</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-lg font-semibold mb-4">Guest Services</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Wifi className="w-4 h-4 text-gray-400" />
                      <span>Free WiFi</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Car className="w-4 h-4 text-gray-400" />
                      <span>Free Parking</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>24h Reception</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>Concierge</span>
                    </div>
                  </div>
                </div>

                <Button 
                  size="lg"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-4 rounded-lg"
                  onClick={() => handleBookRoom()}
                >
                  Contact Hotel
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Modal */}
        <BookingModal 
          room={selectedRoom}
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
        />
      </div>
      <RequestModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        hotelName="Ghaliet Ecolodge & Spa"
      />
    </Layout>
  );
}

// Booking Modal Component  
function BookingModal({ room, isOpen, onClose }: { room: Room | null; isOpen: boolean; onClose: () => void }) {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  if (!isOpen) return null;

  const handleBookingRequest = () => {
    setShowBookingForm(true);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "Booking Request Sent!",
      description: `We'll contact you within 24 hours to confirm your ${room?.name || 'room'} reservation at Ghaliet Ecolodge & Spa.`,
    });
    setTimeout(() => {
      setIsSubmitted(false);
      setShowBookingForm(false);
      onClose();
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Booking Request Sent!</h3>
          <p className="text-gray-600">We'll contact you within 24 hours to confirm your reservation.</p>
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
              <h2 className="text-2xl font-semibold text-gray-900">Book {room?.name}</h2>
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
                  <label className="block text-sm font-medium text-gray-900 mb-2">First Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Email</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Check-in Date</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Check-out Date</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Number of Guests</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Dietary Requirements</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                    <option value="">No special requirements</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="gluten-free">Gluten-free</option>
                    <option value="other">Other (specify in comments)</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Special Requests or Comments</label>
                <textarea 
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Any special requirements, spa treatment requests, or comments..."
                />
              </div>
              
              <div className="bg-amber-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">Room Rate:</span>
                  <span className="text-xl font-bold text-amber-600">{room?.priceRange}/night</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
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
                  className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-semibold"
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
      <div className="bg-white rounded-2xl max-w-lg w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              {room ? `Book ${room.name}` : 'Book Your Stay'}
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {room && (
            <div className="mb-6">
              <img 
                src={room.image} 
                alt={room.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{room.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{room.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-amber-600 font-bold text-xl">{room.priceRange}/night</span>
                <span className="text-gray-500 text-sm">Up to {room.maxGuests} guests</span>
              </div>
            </div>
          )}
          
          <div className="space-y-4">
            <p className="text-gray-600">
              Ready to experience wellness and tranquility at Ghaliet Ecolodge & Spa?
            </p>
            <Button 
              onClick={handleBookingRequest}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3"
            >
              Continue to Booking Form
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}