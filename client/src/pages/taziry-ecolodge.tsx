
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Wifi, Car, Users, Coffee, Waves } from "lucide-react";
import { VisualJourneyGallery } from "@/components/visual-journey-gallery";
import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/layout";
import { RequestModal } from "@/components/request-modal";

const roomTypes = [
  {
    id: "salt-cave-suite",
    name: "Salt Cave Room",
    description: "Therapeutic room built entirely from natural salt blocks",
    size: "40 sqm",
    guests: "2 guests",
    features: ["Natural salt walls", "Therapeutic microclimate", "King bed", "Wellness amenities"],
    coverImage: "/attached_assets/salt-cave-room_1763414086932.jpg",
    price: "From $320/night"
  }
];

const amenities = [
  { icon: <Wifi className="h-5 w-5" />, name: "Free WiFi" },
  { icon: <Car className="h-5 w-5" />, name: "Airport Transfer" },
  { icon: <Users className="h-5 w-5" />, name: "Group Activities" },
  { icon: <Coffee className="h-5 w-5" />, name: "Wellness Café" },
  { icon: <Waves className="h-5 w-5" />, name: "Salt Lake Access" },
  { icon: <MapPin className="h-5 w-5" />, name: "Desert Tours" }
];

const visualJourneyImages = [
  {
    id: "firelight-lounge",
    src: "/attached_assets/C96391FE-A736-4126-A58B-7B65BF05FE83_1763400051581.png",
    alt: "Evening firelight dining lounge with traditional lanterns and fire pit",
    mood: "firelight" as const,
    location: "Firelight Lounge",
    caption: "Evening gatherings under woven lanterns and desert stars",
    size: "large" as const,
    experience: {
      title: "Desert Evening Experience",
      price: "$65",
      action: "Book Now"
    }
  },
  {
    id: "traditional-courtyard",
    src: "/attached_assets/8E1F50A1-E1C2-445E-9CD1-6F9053BBA101_1763469248871.png",
    alt: "Traditional Siwan courtyard with handcrafted pillows and fire bowl",
    mood: "day" as const,
    location: "Traditional Courtyard",
    caption: "Authentic Siwan architecture with handcrafted details",
    size: "medium" as const,
    experience: {
      title: "Courtyard Relaxation",
      price: "Included",
      action: "Book Now"
    }
  },
  {
    id: "evening-courtyard",
    src: "/attached_assets/33428E2F-7C8D-47D4-97EB-88623646A697_1763469545189.png",
    alt: "Evening courtyard with string lights and traditional seating",
    mood: "firelight" as const,
    location: "Evening Courtyard",
    caption: "Magical evenings under string lights and desert sky",
    size: "medium" as const,
    experience: {
      title: "Evening Gathering",
      price: "$45",
      action: "Book Now"
    }
  },
  {
    id: "salt-cave-room",
    src: "/attached_assets/2A1FE634-A478-4ADC-ACAC-A9FFA5675062_1763499569893.png",
    alt: "Serene salt cave bedroom with natural salt walls",
    mood: "firelight" as const,
    location: "Salt Cave Room",
    caption: "Rest in healing salt walls that breathe wellness",
    size: "large" as const,
    experience: {
      title: "Salt Cave Stay",
      price: "From $50",
      action: "Book Now"
    }
  },
  {
    id: "traditional-breakfast",
    src: "/attached_assets/37F6BA06-4DA0-4B60-8C0F-cover_1763501746973.png",
    alt: "Traditional Siwan breakfast spread on terrace",
    mood: "day" as const,
    location: "Breakfast Terrace",
    caption: "Authentic Siwan breakfast with desert views",
    size: "medium" as const,
    experience: {
      title: "Traditional Breakfast",
      price: "Included",
      action: "Book Now"
    }
  },
  {
    id: "salt-meditation",
    src: "/attached_assets/2F983684-E115-desert lounge_1763502683239.png",
    alt: "Meditation in the natural salt cave with candlelight",
    mood: "firelight" as const,
    location: "Salt Meditation Cave",
    caption: "Find inner peace in the therapeutic salt sanctuary",
    size: "medium" as const,
    experience: {
      title: "Salt Cave Meditation",
      price: "$45",
      action: "Book Now"
    }
  },
  {
    id: "halotherapy-session",
    src: "/attached_assets/633769B1-EBD5- solei salt cave_1763502704393.png",
    alt: "Relaxing halotherapy session in salt cave",
    mood: "firelight" as const,
    location: "Halotherapy Room",
    caption: "Breathe deeply in our natural salt therapy space",
    size: "large" as const,
    experience: {
      title: "Halotherapy Treatment",
      price: "$75",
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
          src="/attached_assets/2F983684-E115-4825-99BE-16F57FE8B2D2_1763403667911.png"
          alt="Solei Salt Caves in Siwa Oasis"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
              Solei Salt Caves
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light opacity-90">
              A unique wellness escape crafted entirely from natural Siwan salt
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
            Healing Through Natural Salt
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
            Step into a world sculpted from salt and serenity — where healing energy meets desert 
            tranquility. The Solei Salt Caves offer an immersive retreat for body and soul, surrounded 
            by the timeless beauty of Siwa's landscape. Each room is built entirely from natural salt 
            blocks, offering a therapeutic microclimate that promotes relaxation and well-being.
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
              Natural Salt Cave Suites
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Experience the therapeutic benefits of natural salt in our unique cave rooms, each 
              crafted from authentic Siwan salt blocks to create a healing microclimate.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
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
            Experience the unique atmosphere and healing energy of Solei Salt Caves
          </p>
        </div>
        <VisualJourneyGallery 
          images={visualJourneyImages}
          onBookExperience={(title) => console.log('Booking:', title)}
          hotelName="Solei Salt Caves"
          hotelDescription="Natural salt therapy meets desert serenity — discover healing in every breath at Solei Salt Caves. Tap any photo to learn more or add to your stay."
        />
      </section>

      {/* Location & Experience */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Where Salt Meets Serenity
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Located in the heart of Siwa Oasis, Solei Salt Caves offers a one-of-a-kind wellness 
                experience. Our natural salt cave suites provide therapeutic benefits while maintaining 
                access to Siwa's ancient temples, crystal-clear springs, and the vast expanse of the 
                Great Sand Sea.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>Siwa Oasis, Egypt</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>5-Star Wellness Retreat</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                  <span>Natural salt therapy available</span>
                </div>
              </div>
            </div>
            
            <div className="relative h-96">
              <img
                src="/attached_assets/27E12E89-17BD-4466-8AD4-735527EE5B35_1763403667913.png"
                alt="Solei Salt Caves location in Siwa Oasis"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Experience Natural Salt Therapy
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book your unique wellness retreat and discover the healing power of natural salt in 
            the serene beauty of Siwa Oasis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-3"
              onClick={() => setIsRequestModalOpen(true)}
              data-testid="button-submit-request"
            >
              Submit a Request
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white bg-white/10 hover:bg-white hover:text-blue-700 px-8 py-3"
              onClick={() => window.location.href = '/siwa-sanctuary-simple'}
              data-testid="button-explore-siwa"
            >
              Explore Siwa Oasis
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
        hotelName={`Solei Salt Caves${selectedRoom ? ` - ${roomTypes.find(room => room.id === selectedRoom)?.name}` : ''}`}
      />
    </Layout>
  );
}
