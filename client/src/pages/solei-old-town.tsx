import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, BookOpen, Home, Star, Heart } from "lucide-react";
import { VisualJourneyGallery } from "@/components/visual-journey-gallery";
import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/layout";
import { RequestModal } from "@/components/request-modal";

// Authentic room images
import standardRoomImage from "@assets/Standard Room_1753494119676.png";
import deluxeRoomImage from "@assets/Deluxe Room._1753494119676.png";

import superiorRoomImage from "@assets/Superior Room_1753494119678.png";
const suiteImage = "/attached_assets/suite_room_solei_old_town_1765625251761.JPEG";
import deluxeFamilySuiteImage from "@assets/Deluxe Family Suite_1753494119664.png";

// Atmosphere images
import quietSleepImage from "@assets/quite-sleep_1753494007140.jpg";
import stairsImage from "@assets/stairs_1753494007141.jpg";
import womanInDarkImage from "@assets/woman-in-dark-_1753494119678.png";

const roomTypes = [
  {
    id: "standard-room",
    name: "Standard Room",
    description: "Calm simplicity with handcrafted Siwan details",
    guests: "2 guests",
    features: [
      "Handcrafted Siwan furnishings",
      "Natural clay walls",
      "Traditional textiles",
      "Peaceful atmosphere",
      "Personalized welcome amenities",
      "Daily turndown service"
    ],
    coverImage: standardRoomImage,
    price: "From $50/night",
    personalizedService: "Your dedicated host ensures every detail reflects your preferences"
  },
  {
    id: "deluxe-room", 
    name: "Deluxe Room",
    description: "Added space with warm, natural textures",
    guests: "2 guests",
    features: [
      "Expanded living space",
      "Premium natural materials",
      "Artisan-crafted bed",
      "Soft ambient lighting",
      "Customized room setup",
      "Personal consultation service"
    ],
    coverImage: deluxeRoomImage,
    price: "From $70/night",
    personalizedService: "Room arranged to your exact specifications before arrival"
  },
  {
    id: "superior-room",
    name: "Superior Room",
    description: "Spacious comfort with serene rooftop or courtyard views",
    guests: "2 guests", 
    features: [
      "Rooftop or courtyard views",
      "Enhanced natural lighting",
      "Premium comfort amenities",
      "Quiet location",
      "Personalized stargazing setup",
      "Private sunrise consultation"
    ],
    coverImage: superiorRoomImage,
    price: "From $60/night",
    personalizedService: "Astronomy guide arranges private stargazing sessions on your rooftop"
  },
  {
    id: "suite",
    name: "Suite",
    description: "Two rooms for 4 guests – Ideal for friends or small families seeking privacy",
    guests: "4 guests",
    features: [
      "Two separate rooms",
      "Enhanced privacy",
      "Family-friendly layout",
      "Multiple seating areas",
      "Dedicated family coordinator",
      "Customized activity planning"
    ],
    coverImage: suiteImage,
    price: "From $150/night",
    personalizedService: "Family coordinator crafts activities perfectly suited to your group's interests"
  },
  {
    id: "deluxe-family-suite",
    name: "Deluxe Family Suite",
    description: "For up to 6 guests – Generous spaces to gather and unwind, together",
    guests: "6 guests",
    features: [
      "Multiple bedrooms",
      "Generous gathering spaces",
      "Family-centric design", 
      "Private outdoor areas",
      "Dedicated family butler",
      "Personalized meal planning"
    ],
    coverImage: deluxeFamilySuiteImage,
    price: "From $220/night",
    personalizedService: "Your family butler anticipates every need and creates memorable moments daily"
  }
];

const amenities = [
  { icon: <Home className="h-5 w-5" />, name: "Authentic Siwan Architecture" },
  { icon: <Star className="h-5 w-5" />, name: "Rooftop Terraces" },
  { icon: <MapPin className="h-5 w-5" />, name: "Walking Distance to Shali Fortress" },
  { icon: <BookOpen className="h-5 w-5" />, name: "Near Black Lions Library" },
  { icon: <Heart className="h-5 w-5" />, name: "Conscious Quiet Luxury" },
  { icon: <Users className="h-5 w-5" />, name: "Personalized Service" }
];

const visualJourneyImages = [
  {
    id: "quiet-evening",
    src: quietSleepImage,
    alt: "Peaceful evening atmosphere with traditional lamp lighting",
    mood: "firelight" as const,
    location: "Guest Room",
    caption: "Handcrafted details create intimate, peaceful spaces",
    size: "large" as const,
    experience: {
      title: "Evening Meditation",
      price: "Complimentary",
      action: "Book Session"
    }
  },
  {
    id: "traditional-stairs",
    src: stairsImage,
    alt: "Traditional Siwan stairs leading to rooftop terraces",
    mood: "day" as const,
    location: "Rooftop Access",
    caption: "Authentic architecture connects earth to sky",
    size: "medium" as const,
    experience: {
      title: "Rooftop Sunrise",
      price: "Included",
      action: "Schedule Now"
    }
  },
  {
    id: "contemplative-moment",
    src: womanInDarkImage,
    alt: "Guest enjoying quiet contemplation in traditional setting",
    mood: "firelight" as const,
    location: "Reading Nook",
    caption: "Spaces designed for reflection and connection",
    size: "medium" as const,
    experience: {
      title: "Personal Retreat",
      price: "$45",
      action: "Customize Experience"
    }
  },
  {
    id: "candlelight-ritual",
    src: "/attached_assets/solei-old-town-candlelit.png",
    alt: "Traditional candle lighting ceremony",
    mood: "firelight" as const,
    location: "Ceremonial Space",
    caption: "Candlelit Village at Night - A luxurious Siwan-inspired façade where authenticity meets serenity and healing.",
    size: "large" as const,
    experience: {
      title: "Candle Ceremony",
      price: "$25",
      action: "Join Ritual"
    }
  },
  {
    id: "dawn-lantern",
    src: "/attached_assets/solei_old_town_Dawn_1765626099643.JPG",
    alt: "Traditional oil lantern illuminating ancient walls at dawn",
    mood: "firelight" as const,
    location: "Courtyard",
    caption: "Ancient lanterns guide the way through timeless passages",
    size: "medium" as const,
    experience: {
      title: "Dawn Walk",
      price: "Complimentary",
      action: "Schedule Now"
    }
  },
  {
    id: "twilight-village",
    src: "/attached_assets/solei_old_town_stars_1765626160112.PNG",
    alt: "Village courtyard under twilight sky with moon",
    mood: "sunset" as const,
    location: "Village Center",
    caption: "Where earth meets sky in perfect harmony",
    size: "large" as const,
    experience: {
      title: "Evening Stroll",
      price: "Complimentary",
      action: "Join Walk"
    }
  }
];

export default function SoleiOldTown() {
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
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/20 z-10" />
        <img
          src={stairsImage}
          alt="Soléi Old Town traditional Siwan architecture"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
              Soléi Old Town
            </h1>
            <p className="text-xl md:text-2xl mb-6 font-light opacity-90">
              A serene boutique ecolodge in the heart of Siwa
            </p>
            <p className="text-lg mb-8 opacity-80">
              Steps from the Shali Fortress and the Black Lions Library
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
            A Place to Pause. A Place to Belong.
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
            Blending authentic Siwan design with quiet, conscious luxury, Soléi Old Town 
            invites you to slow down, breathe deeply, and reconnect. Every guest receives 
            personalized attention that transforms your stay into a deeply personal journey.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            Our dedicated team crafts each experience around your individual preferences, 
            ensuring every moment reflects your unique needs and desires. From customized 
            room arrangements to personally guided explorations, your story becomes part 
            of our intimate ecolodge family.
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
              Handcrafted Accommodations
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Six distinct room types, each featuring authentic Siwan architecture and 
              natural materials. Every space is personally curated for your comfort and connection.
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
                  <p className="text-gray-600 mb-3 text-sm leading-relaxed">{room.description}</p>
                  
                  <div className="mb-4 text-sm text-gray-500">
                    <span className="font-medium">For:</span> {room.guests}
                  </div>

                  {/* Personalized Service Highlight */}
                  <div className="mb-4 p-3 bg-amber-50 rounded-lg border-l-4 border-amber-400">
                    <p className="text-sm text-amber-800 font-medium mb-1">Personal Touch</p>
                    <p className="text-xs text-amber-700">{room.personalizedService}</p>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2 text-sm">Features</h4>
                    <div className="grid grid-cols-1 gap-1">
                      {room.features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-center text-xs text-gray-600">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></div>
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
            Moments of Connection
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the intimate rhythms of desert life through personalized moments 
            crafted just for you
          </p>
        </div>
        <VisualJourneyGallery 
          images={visualJourneyImages}
          onBookExperience={(title) => console.log('Booking:', title)}
          hotelName="Soléi Old Town"
          hotelDescription="Peaceful moments in authentic Siwan spaces, handcrafted details under starlight—explore Soléi Old Town through images that capture its soul. Tap any photo to learn more or add to your stay."
        />
      </section>

      {/* Personalized Service Section */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Why Soléi Old Town?
              </h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Authentic Siwan Architecture & Natural Materials</h3>
                    <p className="text-gray-300 text-sm">Every wall, beam, and surface tells the story of traditional desert craftsmanship</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Rooftop Terraces for Sunrise and Stargazing</h3>
                    <p className="text-gray-300 text-sm">Private moments with the cosmos, personalized to your schedule and preferences</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Walking Distance to Cafes, Craft Shops, and the Oasis</h3>
                    <p className="text-gray-300 text-sm">Your personal guide reveals hidden gems and local artisans exclusive to our guests</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Conscious, Quiet Luxury</h3>
                    <p className="text-gray-300 text-sm">Every service anticipates your unspoken needs while honoring the sacred desert environment</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-96">
              <img
                src={womanInDarkImage}
                alt="Guest experiencing personalized service at Soléi Old Town"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-amber-700 to-orange-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Your Personal Desert Sanctuary
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let our dedicated team craft a deeply personal experience that honors both 
            your individual journey and the timeless wisdom of the Siwan desert.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-amber-700 hover:bg-gray-100 px-8 py-3"
              onClick={() => setIsRequestModalOpen(true)}
              data-testid="button-submit-request"
            >
              Submit a Request
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white bg-white/10 hover:bg-white hover:text-amber-700 px-8 py-3"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/attached_assets/solei-old-town-heritage-brochure.pdf';
                link.download = 'Solei-Old-Town-Heritage-Brochure.pdf';
                link.click();
              }}
              data-testid="button-download-brochure"
            >
              Download Brochure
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
        hotelName={`Soléi Old Town Heritage${selectedRoomForBooking ? ` - ${selectedRoomForBooking}` : ''}`}
        hotelEmail="hello@lasolei.com"
      />
    </Layout>
  );
}