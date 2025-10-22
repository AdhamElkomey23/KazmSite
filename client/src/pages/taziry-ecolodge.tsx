import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Wifi, Car, Users, Coffee, Waves } from "lucide-react";
import { VisualJourneyGallery } from "@/components/visual-journey-gallery";
import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/layout";
import { RequestModal } from "@/components/request-modal";

// Placeholder images - to be replaced with actual room images
import placeholderImage from "@assets/desert-room_1752964588962.png";

const roomTypes = [
  {
    id: "desert-suite",
    name: "Desert Suite",
    description: "Spacious suite with panoramic desert views and private terrace",
    size: "45 sqm",
    guests: "2 guests",
    features: ["Private terrace", "Desert view", "King bed", "Sitting area"],
    coverImage: placeholderImage,
    price: "From $280/night"
  },
  {
    id: "garden-room",
    name: "Garden Room",
    description: "Cozy room overlooking the ecolodge's organic gardens",
    size: "35 sqm",
    guests: "2 guests", 
    features: ["Garden view", "Queen bed", "Eco-friendly amenities", "Reading nook"],
    coverImage: placeholderImage,
    price: "From $220/night"
  },
  {
    id: "stargazing-dome",
    name: "Stargazing Dome",
    description: "Unique dome structure with transparent ceiling for stargazing",
    size: "40 sqm",
    guests: "2 guests",
    features: ["Glass ceiling", "Star views", "Circular design", "Romantic setting"],
    coverImage: placeholderImage,
    price: "From $350/night"
  },
  {
    id: "family-villa",
    name: "Family Villa",
    description: "Spacious villa perfect for families with connecting rooms",
    size: "65 sqm",
    guests: "4-6 guests",
    features: ["Two bedrooms", "Family-friendly", "Private courtyard", "Kitchenette"],
    coverImage: placeholderImage,
    price: "From $420/night"
  },
  {
    id: "wellness-suite",
    name: "Wellness Suite",
    description: "Tranquil suite with meditation space and spa amenities",
    size: "50 sqm",
    guests: "2 guests",
    features: ["Meditation corner", "Spa amenities", "Wellness focus", "Quiet location"],
    coverImage: placeholderImage,
    price: "From $320/night"
  },
  {
    id: "eco-cabin",
    name: "Eco Cabin",
    description: "Sustainable cabin built with local materials and solar power",
    size: "30 sqm",
    guests: "2 guests",
    features: ["Solar powered", "Local materials", "Compact design", "Eco-certified"],
    coverImage: placeholderImage,
    price: "From $180/night"
  }
];

const amenities = [
  { icon: <Wifi className="h-5 w-5" />, name: "Free WiFi" },
  { icon: <Car className="h-5 w-5" />, name: "Airport Transfer" },
  { icon: <Users className="h-5 w-5" />, name: "Group Activities" },
  { icon: <Coffee className="h-5 w-5" />, name: "Organic Restaurant" },
  { icon: <Waves className="h-5 w-5" />, name: "Salt Lake Access" },
  { icon: <MapPin className="h-5 w-5" />, name: "Desert Tours" }
];

const visualJourneyImages = [
  {
    id: "sustainability-1",
    src: placeholderImage,
    alt: "Solar panels and sustainable architecture",
    mood: "day" as const,
    location: "Taziry Ecolodge",
    caption: "Sustainable architecture powered by solar energy",
    size: "large" as const,
    experience: {
      title: "Eco Tour",
      price: "$45",
      action: "Book Now"
    }
  },
  {
    id: "wellness-1",
    src: placeholderImage,
    alt: "Meditation space with desert views",
    mood: "dawn" as const,
    location: "Meditation Garden",
    caption: "Start your day with mindful meditation",
    size: "medium" as const,
    experience: {
      title: "Sunrise Meditation",
      price: "$25",
      action: "Book Now"
    }
  },
  {
    id: "community-1",
    src: placeholderImage,
    alt: "Local artisan workshop",
    mood: "firelight" as const,
    location: "Village Workshop",
    caption: "Learn traditional crafts from local artisans",
    size: "medium" as const,
    experience: {
      title: "Artisan Workshop",
      price: "$35",
      action: "Book Now"
    }
  },
  {
    id: "stargazing-1",
    src: placeholderImage,
    alt: "Stargazing session at night",
    mood: "stars" as const,
    location: "Desert Camp",
    caption: "Experience the clearest night sky in Egypt",
    size: "large" as const,
    experience: {
      title: "Stargazing Experience",
      price: "$65",
      action: "Book Now"
    }
  }
];

export default function TaziryEcolodge() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  
  // Handle room selection and proceed to booking
  const handleRoomSelection = (roomId: string) => {
    setSelectedRoom(roomId);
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
          alt="Taziry Ecolodge in Siwa Desert"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
              Taziry Ecolodge
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light opacity-90">
              A serene sustainable retreat tucked at the foot of the iconic Red and White Mountains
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
            Sustainable Luxury in Siwa
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
            Taziry Ecolodge offers an authentic desert experience while maintaining the highest 
            standards of environmental responsibility. Our eco-conscious retreat seamlessly blends 
            luxury with sustainability, providing guests with an unforgettable journey into the 
            heart of Siwa's pristine wilderness.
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
              Sustainable Accommodations
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from our thoughtfully designed rooms and suites, each built with local materials 
              and powered by renewable energy while offering modern comfort.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomTypes.map((room) => (
              <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-64">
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
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{room.description}</p>
                  
                  <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                    <span>{room.size}</span>
                    <span>{room.guests}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button 
                    className="w-full" 
                    onClick={() => handleRoomSelection(room.id)}
                    data-testid={`select-room-${room.id}`}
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
            Visual Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the diverse moods and moments that make Taziry Ecolodge special
          </p>
        </div>
        <VisualJourneyGallery 
          images={visualJourneyImages}
          onBookExperience={(title) => console.log('Booking:', title)}
          hotelName="Taziry Ecolodge"
          hotelDescription="Sustainable luxury beneath the Red and White Mountains, stargazing domes under pristine skies, eco-conscious comfort in the desert—explore Taziry Ecolodge through images that capture its soul. Tap any photo to learn more or add to your stay."
        />
      </section>

      {/* Location & Experience */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Where Desert Meets Sustainability
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Nestled at the base of Siwa's famous Red and White Mountains, Taziry Ecolodge 
                offers unparalleled access to ancient temples, crystal-clear springs, and the 
                vast expanse of the Great Sand Sea, all while maintaining our commitment to 
                environmental stewardship.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>15 minutes from Siwa town center</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>Walking distance to Oracle Temple</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>Direct access to salt lakes</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-96">
              <img
                src={placeholderImage}
                alt="Taziry Ecolodge location with Red and White Mountains"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Experience Sustainable Luxury
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book your eco-conscious desert retreat and discover Siwa's wonders while supporting 
            local communities and environmental conservation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-green-700 hover:bg-gray-100 px-8 py-3"
              onClick={() => setIsRequestModalOpen(true)}
              data-testid="button-submit-request"
            >
              Submit a Request
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white bg-white/10 hover:bg-white hover:text-green-700 px-8 py-3"
              onClick={() => window.open('https://taziry.com/', '_blank')}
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
          setSelectedRoom(null);
        }}
        hotelName={`Taziry Ecolodge${selectedRoom ? ` - ${roomTypes.find(room => room.id === selectedRoom)?.name}` : ''}`}
      />
    </Layout>
  );
}