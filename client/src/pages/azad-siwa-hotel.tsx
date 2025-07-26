import { Star, Wifi, Car, Coffee, Utensils, MapPin, Clock, Users, Bed, Mountain, Bath, Tv, Wind, Phone, Globe, Waves, Sunset, TreePine } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Layout from '@/components/layout/layout';
import { VisualJourneyGallery } from '@/components/visual-journey-gallery';

// Import images
import coverImage from "@assets/Cover_1753546805078.jpg";
import diningAreaImage from "@assets/IMG_3040_1753546805081.jpg";
import pergolaDiningImage from "@assets/IMG_3044_1753546805088.jpg";
import roomInteriorImage from "@assets/IMG_3046_1753546805088.jpg";

const hotelFeatures = [
  { icon: <Star className="h-5 w-5" />, name: "9.4/10 Rating", description: "Superb rating from 98+ guest reviews" },
  { icon: <Coffee className="h-5 w-5" />, name: "Free Breakfast", description: "Continental breakfast served daily 6:30-11:00 AM" },
  { icon: <Wifi className="h-5 w-5" />, name: "High-Speed WiFi", description: "Free WiFi 25+ Mbps in all areas" },
  { icon: <Car className="h-5 w-5" />, name: "Free Parking", description: "On-site self-parking available" },
  { icon: <Phone className="h-5 w-5" />, name: "24/7 Front Desk", description: "Round-the-clock reception service" },
  { icon: <Globe className="h-5 w-5" />, name: "Multilingual Staff", description: "Arabic, English, and French speaking" },
  { icon: <MapPin className="h-5 w-5" />, name: "Prime Location", description: "10 minutes to Oracle Temple & Cleopatra's Bath" },
  { icon: <Utensils className="h-5 w-5" />, name: "Chef Ibrahim", description: "Excellent fresh cuisine and local specialties" }
];

const visualJourneyImages = [
  {
    id: "hotel-exterior",
    src: coverImage,
    alt: "Beautiful exterior of Azad Siwa Hotel with traditional Siwan architecture at twilight",
    mood: "sunset" as const,
    location: "Hotel Exterior",
    caption: "Boutique comfort meets authentic Siwan design with salt-brick walls and palm wood details",
    size: "large" as const,
    experience: {
      title: "Welcome to Azad",
      price: "9.4/10 rated",
      action: "Book Now"
    }
  },
  {
    id: "dining-pergola",
    src: pergolaDiningImage,
    alt: "Stunning wooden pergola dining area with desert sunset views",
    mood: "sunset" as const,
    location: "Outdoor Dining Area",
    caption: "Savor Chef Ibrahim's fresh cuisine under traditional palm wood pergolas",
    size: "large" as const,
    experience: {
      title: "Desert Dining",
      price: "Included",
      action: "Reserve Table"
    }
  },
  {
    id: "garden-dining",
    src: diningAreaImage,
    alt: "Peaceful garden dining area with lush landscaping and comfortable seating",
    mood: "day" as const,
    location: "Garden Restaurant",
    caption: "Enjoy breakfast and meals in our tranquil garden setting with local vegetation",
    size: "medium" as const,
    experience: {
      title: "Garden Breakfast",
      price: "Free daily",
      action: "View Menu"
    }
  },
  {
    id: "room-interior",
    src: roomInteriorImage,
    alt: "Elegant hotel room interior with traditional Siwan rugs and modern amenities",
    mood: "day" as const,
    location: "Guest Room",
    caption: "Spotless rooms with air-conditioning, mini-bar, TV, and beautiful traditional textiles",
    size: "medium" as const,
    experience: {
      title: "Comfortable Stay",
      price: "From $45",
      action: "Select Room"
    }
  }
];

const roomTypes = [
  {
    name: "Double Room",
    description: "Comfortable room for couples with queen bed, air-conditioning, and private bathroom. Features traditional Siwan décor with modern amenities.",
    capacity: "2 guests",
    bedConfiguration: "1 Queen Bed",
    size: "20 m²",
    features: ["Air Conditioning", "Private Bathroom", "Mini-bar", "TV", "Free Toiletries", "Mountain Views"],
    priceFrom: "$45",
    image: roomInteriorImage
  },
  {
    name: "Triple Room", 
    description: "Spacious room perfect for small families or groups of friends. Features one double bed plus single bed with all standard amenities.",
    capacity: "3 guests",
    bedConfiguration: "1 Double + 1 Single Bed",
    size: "25 m²",
    features: ["Air Conditioning", "Private Bathroom", "Mini-bar", "TV", "Free Toiletries", "Extra Space"],
    priceFrom: "$65",
    image: roomInteriorImage
  },
  {
    name: "Deluxe Room",
    description: "Enhanced comfort with premium furnishings and stunning mountain views. Larger space with upgraded amenities and traditional Siwan textiles.",
    capacity: "2 guests",
    bedConfiguration: "1 King Bed",
    size: "28 m²", 
    features: ["Air Conditioning", "Private Bathroom", "Mini-bar", "TV", "Free Toiletries", "Mountain Views", "Premium Linens", "Seating Area"],
    priceFrom: "$75",
    image: roomInteriorImage
  },
  {
    name: "King Room",
    description: "Our finest accommodation with luxurious king bed, premium amenities, and the best mountain views. Perfect for special occasions.",
    capacity: "2 guests",
    bedConfiguration: "1 King Bed", 
    size: "32 m²",
    features: ["Air Conditioning", "Private Bathroom", "Mini-bar", "TV", "Free Toiletries", "Mountain Views", "Premium Linens", "Seating Area", "Work Desk"],
    priceFrom: "$85",
    image: roomInteriorImage
  }
];

export default function AzadSiwaHotel() {
  const { toast } = useToast();

  const handleBookRoom = (roomType: string, price: string) => {
    toast({
      title: "Booking Request",
      description: `Redirecting to booking for ${roomType} at ${price}/night at Azad Siwa Hotel`,
    });
    // In a real app, this would redirect to a booking system
    console.log(`Booking ${roomType} at ${price}`);
  };

  const handleBookExperience = (experienceTitle: string) => {
    toast({
      title: "Experience Booking",
      description: `Booking ${experienceTitle} at Azad Siwa Hotel`,
    });
    console.log(`Booking experience: ${experienceTitle}`);
  };

  const handleContactHotel = () => {
    toast({
      title: "Contact Information",
      description: "Opening contact details for Azad Siwa Hotel",
    });
    // In a real app, this would open contact form or phone dialer
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={coverImage}
              alt="Azad Siwa Hotel exterior with traditional architecture"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              <span className="text-xl font-semibold">9.4/10 Superb Rating</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              Azad Siwa Hotel
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Boutique Oasis Comfort in Siwa — Where personalized service meets authentic Siwan hospitality with spotless cleanliness and warm local charm
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-travel-teal hover:bg-travel-navy text-white px-8 py-4 text-lg"
                onClick={() => handleBookRoom("Any Available Room", "From $45")}
              >
                Book Your Stay
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg"
                onClick={() => {
                  document.getElementById('rooms-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Rooms
              </Button>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Boutique Excellence in the Heart of Siwa</h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto mb-12">
              Experience the warmth of Siwan hospitality at our highly-rated boutique hotel, where meticulous attention to cleanliness 
              and guest comfort creates an unforgettable desert retreat. With personalized service from our dedicated team including 
              Mostafa, Ahmed, Taher, and Mohamed, every detail is prepared with loving care.
            </p>
          </div>
        </section>

        {/* Visual Journey Gallery */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Visual Journey</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover the authentic beauty of Azad Siwa Hotel through our carefully curated gallery showcasing 
                traditional Siwan architecture, peaceful dining spaces, and comfortable accommodations.
              </p>
            </div>
            <VisualJourneyGallery 
              images={visualJourneyImages} 
              onBookExperience={handleBookExperience}
            />
          </div>
        </section>

        {/* Hotel Features */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Why Guests Love Azad Siwa</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {hotelFeatures.map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-travel-teal mb-4">{feature.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.name}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guest Reviews Highlight */}
        <section className="py-20 bg-travel-navy text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-12">What Our Guests Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg italic mb-4">
                  "Everything was prepared WITH LOVING CARE... Very new, stylish hotel, the food is very fresh and delicious"
                </p>
                <p className="text-travel-coral font-semibold">- Guest Review, Booking.com</p>
              </div>
              <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg italic mb-4">
                  "Chef Ibrahim was excellent! Spotless cleanliness, welcoming staff, and relaxing ambiance throughout"
                </p>
                <p className="text-travel-coral font-semibold">- Guest Review, TripAdvisor</p>
              </div>
            </div>
          </div>
        </section>

        {/* Room Types */}
        <section id="rooms-section" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Choose Your Perfect Room</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                All rooms feature air-conditioning, private bathrooms, free toiletries, mini-bar, TV, and comfortable bedding 
                with traditional Siwan décor and modern amenities.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {roomTypes.map((room, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={room.image} 
                      alt={`${room.name} interior`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{room.name}</h3>
                      <div className="text-right">
                        <div className="text-travel-teal font-bold text-xl">{room.priceFrom}</div>
                        <div className="text-gray-500 text-sm">per night</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-6 leading-relaxed">{room.description}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-travel-teal" />
                        <span>{room.capacity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bed className="h-4 w-4 text-travel-teal" />
                        <span>{room.bedConfiguration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-travel-teal" />
                        <span>{room.size}</span>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Room Features</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {room.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 bg-travel-teal rounded-full"></div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-travel-teal hover:bg-travel-navy text-white"
                      onClick={() => handleBookRoom(room.name, room.priceFrom)}
                    >
                      Book {room.name}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Nearby Attractions */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Perfect Siwa Location</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Located on Siwa Road in the Dakrour area, just 10 minutes drive to major attractions including 
                Temple of the Oracle, Cleopatra's Bath, and Gabal Dakrur.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <MapPin className="h-8 w-8 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Oracle Temple</h3>
                <p className="text-gray-600 text-sm">10 minutes drive</p>
                <p className="text-xs text-gray-500 mt-1">Ancient temple complex</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <Waves className="h-8 w-8 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Cleopatra's Bath</h3>
                <p className="text-gray-600 text-sm">10 minutes drive</p>
                <p className="text-xs text-gray-500 mt-1">Natural spring pool</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <Mountain className="h-8 w-8 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Gabal Dakrur</h3>
                <p className="text-gray-600 text-sm">10 minutes drive</p>
                <p className="text-xs text-gray-500 mt-1">Sacred mountain</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Amenities */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Hotel Services & Amenities</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <Coffee className="h-12 w-12 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Daily Breakfast</h3>
                <p className="text-gray-600 text-sm">Fresh continental breakfast served 6:30 AM - 11:00 AM featuring fruit salad and oven-baked pastries</p>
              </div>
              
              <div className="text-center p-6">
                <Phone className="h-12 w-12 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">24/7 Front Desk</h3>
                <p className="text-gray-600 text-sm">Round-the-clock reception, concierge services, and tour desk assistance</p>
              </div>
              
              <div className="text-center p-6">
                <Car className="h-12 w-12 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Free Parking</h3>
                <p className="text-gray-600 text-sm">Complimentary on-site self-parking for all guests</p>
              </div>
              
              <div className="text-center p-6">
                <Wifi className="h-12 w-12 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">High-Speed WiFi</h3>
                <p className="text-gray-600 text-sm">Free WiFi (25+ Mbps) throughout the property and all rooms</p>
              </div>
              
              <div className="text-center p-6">
                <Utensils className="h-12 w-12 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Laundry Service</h3>
                <p className="text-gray-600 text-sm">Professional laundry and dry cleaning services available</p>
              </div>
              
              <div className="text-center p-6">
                <Globe className="h-12 w-12 text-travel-teal mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Multilingual Staff</h3>
                <p className="text-gray-600 text-sm">Our team speaks Arabic, English, and French fluently</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-travel-teal text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Experience Authentic Siwan Hospitality</h2>
            <p className="text-xl mb-8 text-gray-100">
              Join the 98+ guests who rated us 9.4/10 for our spotless cleanliness, warm service, and authentic Siwan experience. 
              Book your stay at Azad Siwa Hotel today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-travel-teal hover:bg-gray-100 px-8 py-4 text-lg"
                onClick={() => handleBookRoom("Any Available Room", "From $45")}
              >
                Book Now
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-travel-teal px-8 py-4 text-lg"
                onClick={handleContactHotel}
              >
                Contact Hotel
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}