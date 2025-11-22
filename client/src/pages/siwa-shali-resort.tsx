import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Wifi, Car, Users, Coffee, Waves, Phone, Mail, Star } from "lucide-react";
import { VisualJourneyGallery } from "@/components/visual-journey-gallery";
import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/layout";
import { RequestModal } from "@/components/request-modal";

// Resort images
import placeholderImage from "@assets/siwa-shali-resort-_1751832607933.jpg";
import candlelitVillageImage from "@assets/siwa-shali-candlelit.jpg";

const roomTypes = [
  {
    id: "deluxe-rooms",
    name: "Deluxe Rooms",
    description: "Generous space with large twin beds in traditional Siwan eco-friendly style",
    size: "Standard",
    guests: "2 guests",
    beds: "Large twin beds (120cm)",
    features: [
      "Air conditioning & ceiling fan",
      "Satellite LCD TV",
      "Mini-bar & telephone",
      "Garden or pool view",
      "Traditional Berber décor",
      "Bathrobes & slippers"
    ],
    coverImage: placeholderImage,
    price: "From $120/night",
    count: "78 available rooms"
  },
  {
    id: "suites",
    name: "Suites", 
    description: "Spacious suites with queen bed in main area and twin beds in adjoining room",
    size: "Large",
    guests: "4 guests",
    beds: "Queen bed + twin beds",
    features: [
      "Separate bedroom areas",
      "Queen size bed in main area", 
      "Twin beds in adjoining room",
      "Air conditioning & ceiling fan",
      "Satellite LCD TV & mini-bar",
      "Premium amenities"
    ],
    coverImage: placeholderImage,
    price: "From $200/night",
    count: "21 available suites"
  }
];

const amenities = [
  { icon: <Wifi className="h-5 w-5" />, name: "Free WiFi Zone" },
  { icon: <Car className="h-5 w-5" />, name: "Free Parking" },
  { icon: <Users className="h-5 w-5" />, name: "Animation Team" },
  { icon: <Coffee className="h-5 w-5" />, name: "Restaurants & Coffee" },
  { icon: <Waves className="h-5 w-5" />, name: "Pool Access" },
  { icon: <Star className="h-5 w-5" />, name: "Event Halls" }
];

const visualJourneyImages = [
  {
    id: "resort-view-1",
    src: placeholderImage,
    alt: "Siwa Shali Resort main building with traditional architecture",
    mood: "day" as const,
    location: "Resort Entrance",
    caption: "Traditional Siwan architecture since 2004",
    size: "large" as const,
    experience: {
      title: "Resort Tour",
      price: "$25",
      action: "Book Now"
    }
  },
  {
    id: "pool-area-1", 
    src: placeholderImage,
    alt: "Resort swimming pool with desert landscape",
    mood: "sunset" as const,
    location: "Pool Area",
    caption: "Relaxing pool area with animation programs",
    size: "medium" as const,
    experience: {
      title: "Pool Activities",
      price: "Included",
      action: "Join Now"
    }
  },
  {
    id: "dining-1",
    src: placeholderImage,
    alt: "Traditional restaurant with oriental cuisine",
    mood: "firelight" as const,
    location: "Main Restaurant",
    caption: "Oriental and international cuisine",
    size: "medium" as const,
    experience: {
      title: "Cultural Dining",
      price: "$45",
      action: "Reserve Table"
    }
  },
  {
    id: "candlelit-village",
    src: candlelitVillageImage,
    alt: "Candlelit village at night with lush gardens",
    mood: "firelight" as const,
    location: "Desert Night",
    caption: "Candlelit Village at Night - Experience Siwa's enchanting evenings",
    size: "large" as const,
    experience: {
      title: "Night Experience",
      price: "Included",
      action: "Experience"
    }
  }
];

export default function SiwaShaliResort() {
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<string | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  const handleRoomBooking = (roomName: string) => {
    setSelectedRoomForBooking(roomName);
    setIsRequestModalOpen(true);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
        <img
          src={placeholderImage}
          alt="Siwa Shali Resort at Gabal El Dakror"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
              Siwa Shali Resort
            </h1>
            <p className="text-xl md:text-2xl mb-4 font-light opacity-90">
              Enjoyable staying since 2004
            </p>
            <p className="text-lg mb-8 opacity-80">
              Located at Gabal El Dakror, Siwa Oasis Egypt
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-black hover:bg-gray-100 px-8 py-3"
                onClick={() => setIsRequestModalOpen(true)}
                data-testid="button-submit-request"
              >
                Submit a Request
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white bg-white/10 hover:bg-white hover:text-black px-8 py-3"
                onClick={() => window.location.href = '/experiences-new'}
                data-testid="button-explore-experiences"
              >
                Explore Experiences
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 text-gray-900">
            Super Family Accommodation
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
            SIWA SHALI Resort has complete entertainment programs for all family members to enjoy. 
            Our beachfront facility provides a specialized animation team, a variety of oriental and 
            international restaurants, kids' activities, and events.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            SIWA SHALI Resort has been a long-standing Siwa Oasis landmark since 2004. Our award-winning 
            facilities feature the best contemporary design with unparalleled customer service, making us 
            one of the finest resorts Siwa has to offer.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {amenities.map((amenity, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="p-3 bg-gray-100 rounded-full mb-3">
                  {amenity.icon}
                </div>
                <span className="text-sm text-gray-600 text-center">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Types */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
              Rooms & Suites
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              99 air-conditioned rooms and suites featuring eco-friendly Siwan style with traditional 
              Berber décor that preserves the magical atmosphere of the desert.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {roomTypes.map((room) => (
              <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-80">
                  <img
                    src={room.coverImage}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-gray-900">
                      {room.price}
                    </Badge>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge variant="outline" className="bg-white/90 text-gray-900 border-gray-300">
                      {room.count}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900">{room.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{room.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-500">
                    <div>
                      <span className="font-medium">Size:</span> {room.size}
                    </div>
                    <div>
                      <span className="font-medium">Guests:</span> {room.guests}
                    </div>
                    <div className="col-span-2">
                      <span className="font-medium">Beds:</span> {room.beds}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 mb-3">Features & Amenities</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {room.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mr-3"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => handleRoomBooking(room.name)}
                    data-testid={`button-book-${room.id}`}
                  >
                    Book This Room
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Journey Gallery */}
      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
            Resort Experience
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the authentic desert hospitality and rich cultural heritage at Siwa Shali Resort
          </p>
        </div>
        <VisualJourneyGallery 
          images={visualJourneyImages}
          onBookExperience={(title) => console.log('Booking:', title)}
          hotelName="Siwa Shali Resort"
          hotelDescription="Traditional architecture meets family entertainment, desert nights under the stars, authentic Siwan hospitality since 2004—explore Siwa Shali Resort through images that capture its soul. Tap any photo to learn more or add to your stay."
        />
      </section>

      {/* Location & Services */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                24/7 Customer Support
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Located at Gabal El Dakror in the heart of Siwa Oasis, our resort offers 
                24-hour front desk service, daily housekeeping, and comprehensive support 
                to ensure your comfort throughout your stay.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>Gabal El Dakror, Siwa Oasis Egypt</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3 text-gray-400" />
                  <span>info@siwashaliresort.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3 text-gray-400" />
                  <span>24/7 Customer Support</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-light text-white mb-1">2004</div>
                  <div className="text-sm text-gray-400">Established</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-light text-white mb-1">99</div>
                  <div className="text-sm text-gray-400">Rooms & Suites</div>
                </div>
              </div>
            </div>
            
            <div className="relative h-96">
              <img
                src={placeholderImage}
                alt="Siwa Shali Resort at Gabal El Dakror location"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Book Your Desert Getaway
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Experience authentic Siwan hospitality at one of the oasis's most established resorts. 
            Complete entertainment programs for the whole family await.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-amber-700 hover:bg-gray-100 px-8 py-3"
              onClick={() => setIsRequestModalOpen(true)}
              data-testid="button-submit-request-cta"
            >
              Submit a Request
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white bg-white/10 hover:bg-white hover:text-amber-700 px-8 py-3"
              onClick={() => window.open('https://siwashaliresort.com/', '_blank', 'noopener,noreferrer')}
              data-testid="button-visit-website"
            >
              Visit Website
            </Button>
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
        hotelName={`Siwa Shali Resort${selectedRoomForBooking ? ` - ${selectedRoomForBooking}` : ''}`}
        hotelEmail="hello@lasolei.com"
      />
    </Layout>
  );
}