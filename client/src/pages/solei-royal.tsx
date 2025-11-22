import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Crown, Waves, Users, ChefHat, Mountain, Star } from "lucide-react";
import { VisualJourneyGallery } from "@/components/visual-journey-gallery";
import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/layout";
import { RequestModal } from "@/components/request-modal";

// Authentic villa images
import naturalSpringImage from "@assets/natural-spring_1753497426905.png";
import roomDoorsImage from "@assets/room-doors_1753497426915.png";
import stableHorseImage from "@assets/stable-for-horse-riding_1753497426916.png";
import suiteEntryImage from "@assets/suite entry_1753497426917.png";
import candlelitVillageImage from "@assets/solei-royal-candlelit.png";

const accommodations = [
  {
    id: "private-villa",
    name: "Private Villa",
    description: "Exclusive royal retreat with handcrafted furnishings and private terraces overlooking the Great Sand Sea",
    guests: "5 guests",
    features: [
      "Complete villa privacy",
      "Multiple bedrooms for 5 guests",
      "4 private pools",
      "2 natural springs",
      "Private terrace with sand dune views",
      "Handcrafted royal furniture",
      "Personal butler service",
      "Traditional Egyptian textiles",
      "Desert garden views",
      "Royal heritage decor"
    ],
    coverImage: suiteEntryImage,
    price: "From $500/night"
  }
];

const luxuryFeatures = [
  { icon: <Crown className="h-5 w-5" />, name: "Royal Heritage", description: "Owned by Prince Abbas Helmy" },
  { icon: <Waves className="h-5 w-5" />, name: "2 Natural Springs", description: "Fed by ancient underground waters" },
  { icon: <Users className="h-5 w-5" />, name: "4 Private Pools", description: "Freshwater & saltwater options" },
  { icon: <Mountain className="h-5 w-5" />, name: "Private Horse Stable", description: "Desert rides at sunrise" },
  { icon: <ChefHat className="h-5 w-5" />, name: "Private Chef", description: "Royal Egyptian cuisine" },
  { icon: <Star className="h-5 w-5" />, name: "Complete Privacy", description: "Exclusive villa rental only" }
];

const visualJourneyImages = [
  {
    id: "natural-spring",
    src: naturalSpringImage,
    alt: "Private natural spring with panoramic views of Siwa's landscape",
    mood: "day" as const,
    location: "Natural Spring Pool",
    caption: "Ancient spring waters beneath endless desert skies",
    size: "large" as const,
    experience: {
      title: "Spring Water Therapy",
      price: "Included",
      action: "Book Session"
    }
  },
  {
    id: "royal-entrance",
    src: roomDoorsImage,
    alt: "Intricately carved traditional doors showcasing royal craftsmanship",
    mood: "day" as const,
    location: "Villa Entrance",
    caption: "Handcrafted doorways tell stories of Egyptian royal heritage",
    size: "medium" as const,
    experience: {
      title: "Heritage Tour",
      price: "Complimentary",
      action: "Schedule Tour"
    }
  },
  {
    id: "horse-riding",
    src: stableHorseImage,
    alt: "Arabian horses by the salt lakes ready for sunrise desert rides",
    mood: "day" as const,
    location: "Private Stable",
    caption: "Noble steeds await your sunrise journey across golden dunes",
    size: "medium" as const,
    experience: {
      title: "Sunrise Horse Ride",
      price: "$150",
      action: "Reserve Ride"
    }
  },
  {
    id: "courtyard-pool",
    src: suiteEntryImage,
    alt: "Private courtyard with traditional architecture and refreshing pool",
    mood: "day" as const,
    location: "Villa Courtyard",
    caption: "Where royal luxury meets timeless desert tranquility",
    size: "large" as const,
    experience: {
      title: "Private Pool Service",
      price: "Included",
      action: "Enjoy Now"
    }
  },
  {
    id: "candlelit-village",
    src: candlelitVillageImage,
    alt: "Candlelit village at night with traditional architecture",
    mood: "firelight" as const,
    location: "Desert Night",
    caption: "Candlelit Village at Night - Experience the magic of the desert under starlight",
    size: "large" as const,
    experience: {
      title: "Evening Experience",
      price: "Included",
      action: "Experience"
    }
  }
];

export default function SoleiRoyal() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  return (
    <Layout>
      <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
        <img
          src={naturalSpringImage}
          alt="Soléi Royal private villa with natural spring and desert views"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-4">
              <Crown className="h-8 w-8 mr-3 text-amber-400" />
              <span className="text-amber-400 text-lg font-medium">Royal Heritage Villa</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
              Soléi Royal
            </h1>
            <p className="text-xl md:text-2xl mb-6 font-light opacity-90">
              Private boutique ecolodge villa on the Great Sand Sea
            </p>
            <p className="text-lg mb-8 opacity-80">
              Owned by Prince Abbas Helmy, descendant of Khedive Mohamed Ali Pasha
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-amber-600 text-white hover:bg-amber-700 px-8 py-3"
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

      {/* Royal Heritage Introduction */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Crown className="h-6 w-6 mr-3 text-amber-600" />
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">
              A Legacy of Royal Hospitality
            </h2>
          </div>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
            Nestled on the edge of Siwa's Great Sand Sea, Soléi Royal offers quiet seclusion 
            with timeless desert luxury. This private sanctuary carries the distinguished legacy 
            of Prince Abbas Helmy, descendant of the royal Mohamed Ali Pasha dynasty.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            Built from local salt stone, olive wood, and palm trunks, the villa honors traditional 
            Siwan architecture while providing modern royal comforts. Your private chef prepares 
            authentic Egyptian cuisine, while dedicated staff ensure every moment reflects the 
            refined hospitality of Egypt's royal heritage.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {luxuryFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="p-4 bg-amber-50 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <div className="text-amber-600">{feature.icon}</div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.name}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodations */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
              Private Villa
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Exclusive royal villa accommodating up to 5 guests with complete privacy, 
              4 pools, 2 natural springs, and royal Egyptian heritage throughout.
            </p>
          </div>

          <div className="grid md:grid-cols-1 gap-12">
            {accommodations.map((room) => (
              <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-80">
                  <img
                    src={room.coverImage}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-amber-100 text-amber-800 border-amber-200">
                      {room.price}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900">{room.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{room.description}</p>
                  
                  <div className="mb-6 text-sm text-gray-500">
                    <span className="font-medium">Accommodates:</span> {room.guests}
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 mb-3">Royal Amenities</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {room.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-amber-400 rounded-full mr-3"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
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
            Royal Desert Sanctuary
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the exclusive experiences that await in your private royal retreat
          </p>
        </div>
        <VisualJourneyGallery 
          images={visualJourneyImages}
          onBookExperience={(title) => console.log('Booking:', title)}
          hotelName="Soléi Royal"
          hotelDescription="Natural springs beneath endless skies, royal heritage in the sand dunes, private moments of desert luxury—explore Soléi Royal through images that capture its soul. Tap any photo to learn more or add to your stay."
        />
      </section>

      {/* Villa Highlights */}
      <section className="py-20 px-4 bg-gradient-to-r from-amber-900 to-orange-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Villa Highlights
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Every detail designed for royal comfort and authentic desert luxury
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-light mb-2">5</div>
              <div className="text-sm opacity-80">Guest Capacity</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-light mb-2">4</div>
              <div className="text-sm opacity-80">Private Pools</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-light mb-2">2</div>
              <div className="text-sm opacity-80">Natural Springs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-light mb-2">∞</div>
              <div className="text-sm opacity-80">Desert Views</div>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-light mb-6">Natural Springs & Four Pools</h3>
              <p className="text-lg opacity-90 mb-6 leading-relaxed">
                Your two private natural springs feed four exclusive pools - offering both 
                refreshing freshwater and therapeutic saltwater options. These ancient waters 
                have nourished the desert for centuries, now exclusively yours to enjoy.
              </p>
              <p className="text-lg opacity-90 leading-relaxed">
                Your dedicated chef crafts meals using traditional recipes passed down through 
                royal Egyptian kitchens, while the horse stable provides noble Arabian steeds 
                for sunrise rides across the infinite sand dunes.
              </p>
            </div>
            
            <div className="relative h-96">
              <img
                src={stableHorseImage}
                alt="Arabian horses at the private stable for desert adventures"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Booking */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Crown className="h-8 w-8 mr-3 text-amber-400" />
            <h2 className="text-4xl md:text-5xl font-light">
              Your Royal Sanctuary Awaits
            </h2>
          </div>
          <p className="text-xl mb-8 opacity-90">
            Experience the legacy of Egyptian royalty in complete privacy and luxury. 
            Soléi Royal accommodates exclusive villa rentals only, ensuring your retreat 
            remains intimate and utterly private.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-amber-600 text-white hover:bg-amber-700 px-8 py-3"
              onClick={() => setIsRequestModalOpen(true)}
              data-testid="button-submit-request-cta"
            >
              Submit a Request
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white bg-white/10 hover:bg-white hover:text-amber-600 px-8 py-3"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/attached_assets/solei-old-town-heritage-brochure.pdf';
                link.download = 'Solei-Royal-Brochure.pdf';
                link.click();
              }}
              data-testid="button-download-brochure"
            >
              Download Brochure
            </Button>
          </div>
          <p className="text-sm opacity-70 mt-6">
            Minimum 3-night stay • Complete villa rental only • Private chef and staff included
          </p>
        </div>
      </section>
      </div>
      <RequestModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        hotelName="Soléi Royal"
        hotelEmail="hello@lasolei.com"
      />
    </Layout>
  );
}