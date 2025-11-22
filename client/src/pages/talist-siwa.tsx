import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, Users, Waves, ChefHat, Sun, Heart, Recycle, MapPin } from "lucide-react";
import { VisualJourneyGallery } from "@/components/visual-journey-gallery";
import { motion } from "framer-motion";
import Layout from "@/components/layout/layout";
import { RequestModal } from "@/components/request-modal";
import { useState } from "react";

// Authentic Talist Siwa images
import bungalowImage from "@assets/bungalow_1753545430987.jpg";
import chaletImage from "@assets/Chalets_1753545430991.jpg";
import familySuiteImage from "@assets/family-suit_1753545430991.jpg";
import lodgePoolImage from "@assets/lodge-pool_1753545430992.jpg";
import sunsetPoolImage from "@assets/sunset-pool_1753545430992.jpg";
import viewFromLodgeImage from "@assets/the-view-from-the-lodge_1753545430992.jpg";
import candlelitVillageImage from "@assets/talist-siwa-candlelit.jpg";

const accommodations = [
  {
    id: "bungalows",
    name: "Garden Bungalows",
    subtitle: "Handcrafted Wood & Salt-Stone",
    description: "A tribute to Siwan craftsmanship, our charming bungalows are crafted from handmade wood and salt-stone, blending seamlessly with the tranquil gardens.",
    capacity: "1-4 guests",
    view: "Garden Views",
    features: [
      "Private terrace with peaceful garden views",
      "En-suite bathroom with hot and cold water",
      "Private entrance for quiet stays",
      "Handcrafted Siwan wood interiors",
      "Traditional fabric furnishings",
      "Available in single, double, triple, or quadruple beds"
    ],
    coverImage: bungalowImage,
    price: "From $65/night",
    highlight: "Perfect for solo travelers, couples, or small groups"
  },
  {
    id: "chalets",
    name: "Lakeside Chalets",
    subtitle: "Stone-Built with Lake Views",
    description: "Perched by the lake, our stone-built chalets offer uninterrupted views of Siwa Lake. A little more spacious, they're ideal for those seeking extra serenity and privacy.",
    capacity: "1-3 guests",
    view: "Siwa Lake Views",
    features: [
      "Private terrace with lakeside views",
      "En-suite bathroom with hot and cold water",
      "Private entrance for added seclusion",
      "Stone construction with modern comforts",
      "Harmonious blend of tradition and comfort",
      "More spacious than bungalows"
    ],
    coverImage: chaletImage,
    price: "From $85/night",
    highlight: "Ideal for those seeking extra serenity and privacy"
  },
  {
    id: "family-suites",
    name: "Family Suites",
    subtitle: "Two Interconnected Rooms",
    description: "Designed for larger families or friend groups, our Family Suites feature two interconnected rooms that balance privacy with shared moments.",
    capacity: "3-7 guests",
    view: "Garden & Pool Views",
    features: [
      "Two interconnected rooms for privacy",
      "Private terrace with gathering space",
      "En-suite bathroom with hot and cold water",
      "Private entrance",
      "Plenty of room for kids to play",
      "Traditional Siwan decor and textiles"
    ],
    coverImage: familySuiteImage,
    price: "From $125/night",
    highlight: "Perfect for families and friend groups"
  }
];

const sustainableFeatures = [
  { icon: <Sun className="h-5 w-5" />, name: "100% Solar Power", description: "Completely solar-powered eco-lodge" },
  { icon: <Leaf className="h-5 w-5" />, name: "Eco-Friendly", description: "Minimal environmental impact" },
  { icon: <Heart className="h-5 w-5" />, name: "Family Built", description: "Built with heart by husband-wife duo" },
  { icon: <ChefHat className="h-5 w-5" />, name: "Homemade Cuisine", description: "Family recipes with Siwan flavors" },
  { icon: <Recycle className="h-5 w-5" />, name: "Local Crafts", description: "Supporting Siwan women artisans" },
  { icon: <Waves className="h-5 w-5" />, name: "Natural Springs", description: "Access to natural pools nearby" }
];

const visualJourneyImages = [
  {
    id: "sunset-pool",
    src: sunsetPoolImage,
    alt: "Spectacular sunset over the eco-lodge pool with traditional Siwan architecture",
    mood: "sunset" as const,
    location: "Main Pool Area",
    caption: "Where solar-powered sustainability meets desert luxury",
    size: "large" as const,
    experience: {
      title: "Sunset Pool Time",
      price: "Included",
      action: "Book Stay"
    }
  },
  {
    id: "bungalow-interior",
    src: bungalowImage,
    alt: "Handcrafted bungalow interior with traditional Siwan textiles and woodwork",
    mood: "day" as const,
    location: "Garden Bungalow",
    caption: "Handmade wood and salt-stone craftsmanship in perfect harmony",
    size: "medium" as const,
    experience: {
      title: "Bungalow Stay",
      price: "From $85",
      action: "Book Now"
    }
  },
  {
    id: "chalet-room",
    src: chaletImage,
    alt: "Spacious chalet interior with lake views and traditional Siwan handicrafts",
    mood: "day" as const,
    location: "Lakeside Chalet",
    caption: "Stone-built comfort with uninterrupted Siwa Lake views",
    size: "medium" as const,
    experience: {
      title: "Chalet Experience",
      price: "From $110",
      action: "Reserve"
    }
  },
  {
    id: "lodge-view",
    src: viewFromLodgeImage,
    alt: "Panoramic view from the lodge showing Siwa's stunning landscape at golden hour",
    mood: "sunset" as const,
    location: "Lodge Terrace",
    caption: "Leave the city behind and reconnect with nature's rhythm",
    size: "large" as const,
    experience: {
      title: "Desert Safari",
      price: "$95",
      action: "Book Adventure"
    }
  },
  {
    id: "pool-area",
    src: lodgePoolImage,
    alt: "Traditional salt-stone pool area with eco-friendly design and palm trees",
    mood: "day" as const,
    location: "Pool Terrace",
    caption: "Solar-powered luxury in harmony with Siwa's ecosystem",
    size: "medium" as const,
    experience: {
      title: "Eco Pool Day",
      price: "Included",
      action: "Relax"
    }
  },
  {
    id: "candlelit-village",
    src: candlelitVillageImage,
    alt: "Candlelit village at night under golden sunset",
    mood: "firelight" as const,
    location: "Desert Night",
    caption: "Candlelit Village at Night - A magical Siwa experience at dusk",
    size: "large" as const,
    experience: {
      title: "Evening Magic",
      price: "Included",
      action: "Experience"
    }
  }
];

export default function TalistSiwa() {
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<string>("");

  const handleRoomBooking = (roomName: string) => {
    setSelectedRoom(roomName);
    setIsRequestModalOpen(true);
  };
  
  return (
    <Layout>
      <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/20 z-10" />
        <img
          src={sunsetPoolImage}
          alt="Talist Siwa eco-lodge at sunset with traditional architecture and pool"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-4">
              <Leaf className="h-8 w-8 mr-3 text-green-400" />
              <span className="text-green-400 text-lg font-medium">Soulful Oasis Retreat</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wide">
              Talist Siwa
            </h1>
            <p className="text-xl md:text-2xl mb-6 font-light opacity-90">
              Where nature, heritage, and comfort intertwine
            </p>
            <p className="text-lg mb-8 opacity-80">
              100% solar-powered eco-lodge built with heart by a family for conscious travelers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-green-600 text-white hover:bg-green-700 px-8 py-3"
                onClick={() => setIsRequestModalOpen(true)}
                data-testid="button-submit-request"
              >
                Submit a Request
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white bg-white/10 hover:bg-white hover:text-green-600 px-8 py-3"
                onClick={() => window.location.href = '/experiences-new'}
                data-testid="button-discover-experiences"
              >
                Discover Experiences
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sustainable by Nature Introduction */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <Sun className="h-6 w-6 mr-3 text-amber-500" />
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">
              Sustainable by Nature
            </h2>
          </div>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
            We proudly run on 100% solar power, reflecting our deep respect for Siwa's fragile ecosystem. 
            Built with heart by a husband-and-wife duo and their children, our eco-lodge is a sanctuary 
            for those seeking peace, purpose, and the true spirit of Siwa.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            All rooms come with USB charging ports, while standard power plugs are available on the 
            dining terrace for shared use. To preserve our low-impact lifestyle, we kindly ask guests 
            to refrain from using high-energy devices like irons, kettles, or hairdryers.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sustainableFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="p-4 bg-green-50 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <div className="text-green-600">{feature.icon}</div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.name}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your Stay, Your Way - Accommodations */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
              Your Stay, Your Way
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from three unique accommodation styles, each crafted with traditional Siwan 
              materials and designed for conscious travelers seeking authentic desert experiences.
            </p>
          </div>

          <div className="space-y-16">
            {accommodations.map((room, index) => (
              <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
                  <div className={`relative h-80 md:h-auto ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <img
                      src={room.coverImage}
                      alt={room.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                        {room.price}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className={`p-8 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div className="mb-4">
                      <h3 className="text-3xl font-light mb-2 text-gray-900">{room.name}</h3>
                      <p className="text-green-600 font-medium mb-3">{room.subtitle}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <span className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {room.capacity}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {room.view}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">{room.description}</p>
                    <p className="text-sm text-green-600 font-medium mb-6">{room.highlight}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-medium text-gray-900 mb-3">Features & Amenities</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {room.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button 
                      className="bg-green-600 text-white hover:bg-green-700"
                      onClick={() => handleRoomBooking(room.name)}
                      data-testid={`button-book-${room.id}`}
                    >
                      Book {room.name}
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Journey Gallery */}
      <section className="py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
            Sustainable Desert Living
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience conscious travel where every moment connects you with nature, heritage, and purpose
          </p>
        </div>
        <VisualJourneyGallery 
          images={visualJourneyImages}
          onBookExperience={(title) => console.log('Booking:', title)}
          hotelName="Talist Siwa"
          hotelDescription="Sunset over solar-powered luxury, handcrafted bungalows in tranquil gardens, family-made warmth in the desert—explore Talist Siwa through images that capture its soul. Tap any photo to learn more or add to your stay."
        />
      </section>

      {/* What Makes Talist Siwa Special */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-900 to-emerald-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              What Makes Talist Siwa Special?
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              More than accommodation - a conscious travel experience rooted in sustainability and community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="text-center">
              <div className="p-6 bg-green-800 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Sun className="h-12 w-12 text-amber-300" />
              </div>
              <h3 className="text-2xl font-light mb-4">Sustainable Comfort</h3>
              <p className="opacity-90 leading-relaxed">
                Live in harmony with nature through 100% solar-powered living, 
                thoughtfully curated for minimal environmental impact.
              </p>
            </div>
            
            <div className="text-center">
              <div className="p-6 bg-green-800 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <ChefHat className="h-12 w-12 text-amber-300" />
              </div>
              <h3 className="text-2xl font-light mb-4">Homemade Cuisine</h3>
              <p className="opacity-90 leading-relaxed">
                Savor family recipes infused with Siwan warmth and Egyptian flavor, 
                prepared fresh and with love by our family kitchen.
              </p>
            </div>
            
            <div className="text-center">
              <div className="p-6 bg-green-800 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Heart className="h-12 w-12 text-amber-300" />
              </div>
              <h3 className="text-2xl font-light mb-4">Siwan Handcrafts</h3>
              <p className="opacity-90 leading-relaxed">
                Visit our on-site artisan store where local women's handmade crafts shine. 
                Every purchase supports the Siwan community and its rich cultural legacy.
              </p>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-light mb-8">Discover Siwa with Us</h3>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <h4 className="font-semibold mb-2">Salt Lakes</h4>
                <p className="text-sm opacity-80">Float weightlessly in otherworldly waters</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Ancient Wonders</h4>
                <p className="text-sm opacity-80">Visit Oracle Temple & Shali Fortress</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Desert Safari</h4>
                <p className="text-sm opacity-80">Dash across dunes and find magic</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Natural Springs</h4>
                <p className="text-sm opacity-80">Soak in nature's own thermal pools</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Retreats & Booking */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Where Heritage Meets Harmony
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Whether you're dreaming of a wedding under the stars, a mindful yoga retreat, 
            or a tailor-made getaway, we're here to make it unforgettable.
          </p>
          <p className="text-lg mb-8 opacity-80">
            Let us help you leave the city behind and reconnect with nature, culture, and yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-green-600 text-white hover:bg-green-700 px-8 py-3"
              onClick={() => setIsRequestModalOpen(true)}
              data-testid="button-submit-request-cta"
            >
              Submit a Request
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white bg-white/10 hover:bg-white hover:text-green-600 px-8 py-3"
              onClick={() => window.open('https://talistsiwa.com/', '_blank', 'noopener,noreferrer')}
              data-testid="button-visit-website"
            >
              Visit Website
            </Button>
          </div>
          <p className="text-sm opacity-70 mt-6">
            Family-run eco-lodge • 100% solar powered • Supporting local artisans
          </p>
        </div>
      </section>
      </div>
      <RequestModal
        isOpen={isRequestModalOpen}
        onClose={() => {
          setIsRequestModalOpen(false);
          setSelectedRoom("");
        }}
        hotelName={`Talist Siwa${selectedRoom ? ` - ${selectedRoom}` : ''}`}
        hotelEmail="hello@lasolei.com"
      />
    </Layout>
  );
}