
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Star, Wifi, Car, TreePine, Dumbbell, Users, Utensils, MapPin, Phone, Mail, Globe, Clock, CheckCircle, Heart, Leaf, Sparkles, X } from "lucide-react";
import Layout from "@/components/layout/layout";
import { useToast } from "@/hooks/use-toast";
import { RequestModal } from '@/components/request-modal';

// Import room images
import coverImage from "@assets/Cover_1763399616165.png";
import poolViewImage from "@assets/Pool View _1763399632056.png";
import gardenViewImage from "@assets/Garden View _1763399700870.png";
import desertViewImage from "@assets/2A1FE634-A478-4ADC-ACAC-A9FFA5675062_1763499569893.png";
import poolFirePitImage from "@assets/Panoramic Pool & Fire Pit_1763498746341.png";
import archViewImage from "@assets/Desert Terrace_1763498937716.png";
import sunsetPoolsideImage from "@assets/Sunset Poolside_1763498887334.png";
import exteriorImage from "@assets/IMG_7526_1763500164670.jpg";
import candlelitVillageImage from "@assets/solei-desert-retreat-candlelit.png";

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
    id: "garden-view",
    name: "Garden View Room",
    type: "Standard",
    description: "Serene accommodation overlooking lush desert gardens and palm groves, featuring traditional Siwan design with modern comfort and private bathroom.",
    features: [
      "Garden view with palm groves",
      "Private bathroom",
      "Traditional Siwan décor",
      "Air conditioning & ceiling fan",
      "Premium linens",
      "Handcrafted local furnishings",
      "Eco-friendly amenities",
      "Desert tranquility"
    ],
    image: gardenViewImage,
    priceRange: "$50+",
    maxGuests: 2
  },
  {
    id: "pool-view",
    name: "Pool View Room", 
    type: "Deluxe",
    description: "Elegant room with direct views of our panoramic pool, offering the perfect blend of luxury and relaxation with stunning sunset vistas.",
    features: [
      "Panoramic pool view",
      "Private terrace access",
      "Sunset viewing spot",
      "King-size bed with premium linens",
      "Private bathroom",
      "Air conditioning",
      "Modern amenities",
      "Desert oasis atmosphere"
    ],
    image: poolViewImage,
    priceRange: "$70+",
    maxGuests: 2
  },
  {
    id: "desert-view",
    name: "Desert View Room",
    type: "Premium",
    description: "Luxurious accommodation with breathtaking panoramic views of the Great Sand Sea and desert lakes, perfect for experiencing the majesty of Siwa.",
    features: [
      "Great Sand Sea panoramic views",
      "Desert lake vistas",
      "Private balcony",
      "King-size bed",
      "Premium bathroom amenities",
      "Air conditioning & natural ventilation",
      "Handcrafted furnishings",
      "Ultimate desert immersion"
    ],
    image: desertViewImage,
    priceRange: "$60+",
    maxGuests: 2
  }
];

const galleryImages = [
  {
    id: "pool-firepit",
    title: "Panoramic Pool & Fire Pit",
    description: "Panoramic pool with traditional fire pit and sunset desert views",
    image: poolFirePitImage
  },
  {
    id: "arch-view",
    title: "Desert Terrace", 
    description: "Traditional architecture with breathtaking desert vistas",
    image: archViewImage
  },
  {
    id: "pool-sunset",
    title: "Sunset Poolside",
    description: "Evening ambiance with traditional Siwan seating",
    image: sunsetPoolsideImage
  },
  {
    id: "desert-exterior",
    title: "Desert Sanctuary",
    description: "Peaceful retreat in the heart of Siwa",
    image: exteriorImage
  },
  {
    id: "garden-view",
    title: "Garden Serenity",
    description: "Lush palm groves surrounding the retreat",
    image: gardenViewImage
  },
  {
    id: "candlelit-village",
    title: "Candlelit Village at Night",
    description: "Experience the magic of Siwa after dark with enchanting evening ambiance",
    image: candlelitVillageImage
  }
];

export default function SoleiDesertRetreat() {
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<string | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const handleBookRoom = (room?: Room) => {
    if (room) {
      setSelectedRoomForBooking(room.name);
    }
    setIsRequestModalOpen(true);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${coverImage})` }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
          
          <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
            <div className="mb-6">
              <div className="flex items-center justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2 text-lg font-medium">5-Star Desert Retreat</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Solei Desert Retreat
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
                Where the desert meets the sky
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
                  A Secluded Desert Haven
                </h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Where golden sands whisper stories of peace — Solei Desert Retreat invites you to reconnect with nature. Nestled in the heart of Siwa Oasis, our exclusive 6-room retreat offers an intimate escape into the desert's timeless beauty.
                  </p>
                  <p>
                    Enjoy breathtaking sunsets over the Great Sand Sea, a serene pool with panoramic views, and authentic Siwan hospitality that makes every moment unforgettable. Each of our three unique room types offers private bathrooms and stunning vistas of desert landscapes and shimmering lakes.
                  </p>
                  <p>
                    Experience the perfect balance of luxury and nature, where modern comfort meets the ancient spirit of the Sahara, creating a sanctuary for those seeking tranquility and authentic connection.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600">5★</div>
                    <div className="text-gray-600">Luxury Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-amber-600">6</div>
                    <div className="text-gray-600">Exclusive Rooms</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img 
                  src={poolFirePitImage} 
                  alt="Solei Desert Retreat pool and desert views" 
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center gap-3">
                    <Leaf className="w-8 h-8 text-green-600" />
                    <div>
                      <div className="font-semibold text-gray-900">Eco-Luxury</div>
                      <div className="text-gray-600 text-sm">Sustainable Design</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Facilities & Amenities */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Signature Facilities & Amenities
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience luxury in the desert with our carefully curated facilities designed for ultimate relaxation
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">🏊</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Panoramic Pool</h3>
                <p className="text-gray-600">A stunning panoramic pool with breathtaking sunset views over the desert</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">🔥</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Desert Lounge & Fire Pit</h3>
                <p className="text-gray-600">Gather under the stars at our desert lounge with traditional fire pit for evening conversations</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-shadow">
                <TreePine className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Private Terraces</h3>
                <p className="text-gray-600">Each room features a private terrace with panoramic desert and lake views</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 hover:shadow-lg transition-shadow">
                <Utensils className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Authentic Dining</h3>
                <p className="text-gray-600">Savor traditional Siwan cuisine and international dishes with locally-sourced ingredients</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 hover:shadow-lg transition-shadow">
                <Wifi className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Modern Comfort</h3>
                <p className="text-gray-600">Free WiFi, air conditioning, and premium amenities throughout the retreat</p>
              </div>

              <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 hover:shadow-lg transition-shadow">
                <Car className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Concierge Services</h3>
                <p className="text-gray-600">Free parking, desert excursion planning, and personalized service</p>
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
                Where golden sands whisper stories of peace — discover the beauty of Solei Desert Retreat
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
                Desert View Accommodations
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Three unique room types, each offering stunning panoramic views of the Great Sand Sea and desert lakes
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
                      data-testid={`button-book-${room.id}`}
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
                  Your Desert Sanctuary in Siwa Oasis
                </h2>
                <div className="space-y-4 text-gray-700 mb-8">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                    <span>Located in the peaceful heart of Siwa Oasis, surrounded by palm groves and desert landscapes</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                    <span>Easy access to Siwa's ancient sites, natural springs, and the Great Sand Sea</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                    <span>Secluded location perfect for ultimate relaxation and desert immersion</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-lg font-semibold mb-4">Check-in Information</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>Check-in: After 2:00 PM</div>
                    <div>Check-out: By 12:00 PM</div>
                    <div>Payment: Major credit cards and cash accepted</div>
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
                      <span>reservations@soleidesertretreat.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span>+20 46 XXX XXXX</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-gray-400" />
                      <span>www.soleidesertretreat.com</span>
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
                      <span>24h Service</span>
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
                  onClick={() => setIsRequestModalOpen(true)}
                  data-testid="button-contact-hotel"
                >
                  Contact Hotel
                </Button>
              </div>
            </div>
          </div>
        </section>

      </div>
      <RequestModal
        isOpen={isRequestModalOpen}
        onClose={() => {
          setIsRequestModalOpen(false);
          setSelectedRoomForBooking(null);
        }}
        hotelName={`Solei Desert Retreat${selectedRoomForBooking ? ` - ${selectedRoomForBooking}` : ''}`}
      />
    </Layout>
  );
}
