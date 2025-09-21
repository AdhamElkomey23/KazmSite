import Layout from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plane, Sun, Users, Building, Star, Utensils, Lightbulb, Anchor, Shell } from "lucide-react";

export default function NorthCoastTravelTips() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    {
      src: "/attached_assets/Address beach Resort _1758144493080.jpg",
      alt: "Luxury resort pools with Mediterranean views",
      title: "Luxury Resort Pools",
      type: "image"
    },
    {
      src: "/attached_assets/ El Alamein's WWII _1758262774770.jpg", 
      alt: "Al-Alamein WWII Museum - Historic battle site",
      title: "Al-Alamein Museum",
      type: "image"
    },
    {
      src: "/attached_assets/el gouna nightlife_1754270925465.mp4",
      alt: "Beach club nightlife and entertainment",
      title: "Beach Club Nightlife",
      type: "video"
    },
    {
      src: "/attached_assets/beach_1754271424219.mp4",
      alt: "Beautiful North Coast beaches and Mediterranean views",
      title: "Mediterranean Beaches",
      type: "video"
    }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const tips = [
    {
      id: "getting-there",
      icon: Plane,
      title: "Getting There ✈️",
      bgColor: "bg-white",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">From Cairo:</h4>
            <p className="text-gray-700">3–4 hours by car on the Desert Road.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Airports:</h4>
            <p className="text-gray-700">Borg El Arab (Alexandria) or Marsa Matrouh for western resorts.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Transport:</h4>
            <p className="text-gray-700">Car hire is the most practical option; taxis are limited.</p>
          </div>
        </div>
      )
    },
    {
      id: "best-time",
      icon: Sun,
      title: "Best Time to Visit 🌤️",
      bgColor: "bg-cyan-50",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">June–September:</h4>
            <p className="text-gray-700">High season, lively atmosphere, crowded beaches.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">May & October:</h4>
            <p className="text-gray-700">Pleasant weather, fewer crowds, lower rates.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Winter:</h4>
            <p className="text-gray-700">Resorts are quieter; some facilities close.</p>
          </div>
        </div>
      )
    },
    {
      id: "culture-etiquette",
      icon: Users,
      title: "Local Culture & Etiquette 🤝",
      bgColor: "bg-white",
      content: (
        <div className="space-y-4">
          <ul className="space-y-2 text-gray-700">
            <li>• More relaxed than Siwa, but modest dress expected outside private resorts</li>
            <li>• Arabic greetings appreciated</li>
            <li>• Friday evenings → local families gather; beaches are busier</li>
            <li>• Respect local customs and beach etiquette</li>
          </ul>
        </div>
      )
    },
    {
      id: "accommodation",
      icon: Building,
      title: "Accommodation 🏨",
      bgColor: "bg-cyan-50",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Luxury Resorts:</h4>
            <p className="text-gray-700">Rixos, Al Alamein Hotel, Address Beach Resort.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Boutique Hotels:</h4>
            <p className="text-gray-700">Casa Cook, Soul Luxury Beach Resort.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Family Options:</h4>
            <p className="text-gray-700">JAZ Almaza, Vida Marina.</p>
          </div>
          <div className="bg-blue-100 p-4 rounded-lg border border-blue-200">
            <p className="text-blue-800 font-medium">💡 Tip: Book early in summer — prices double at peak.</p>
          </div>
        </div>
      )
    },
    {
      id: "experiences",
      icon: Star,
      title: "Must-Try Experiences 🌟",
      bgColor: "bg-white",
      content: (
        <div className="space-y-4">
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-cyan-500">🏖️</span>
              <div>
                <span className="font-semibold">Beaches:</span> White sands rival Mediterranean hotspots.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-500">🏛️</span>
              <div>
                <span className="font-semibold">Al-Alamein WWII Museum:</span> Learn about the historic battle.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-500">🌃</span>
              <div>
                <span className="font-semibold">Marassi & Marina Nightlife:</span> Trendy clubs, fine dining, shopping.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-500">🚤</span>
              <div>
                <span className="font-semibold">Water Sports:</span> Jet skiing, parasailing, sailing.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-500">🗺️</span>
              <div>
                <span className="font-semibold">Day Trips:</span> Alexandria (2 hrs) or Siwa (6 hrs).
              </div>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: "food-drink",
      icon: Utensils,
      title: "Food & Drink 🍴",
      bgColor: "bg-cyan-50",
      content: (
        <div className="space-y-4">
          <ul className="space-y-3 text-gray-700">
            <li>• <span className="font-semibold">Fresh seafood platters:</span> grilled sea bass, calamari, shrimp tagines</li>
            <li>• <span className="font-semibold">Local treats:</span> feteer meshaltet (layered pastry), Egyptian-style ice cream</li>
            <li>• All-inclusive options in resorts, but venture out for authentic meals</li>
          </ul>
        </div>
      )
    },
    {
      id: "practical-tips",
      icon: Lightbulb,
      title: "Practical Tips 💡",
      bgColor: "bg-white",
      content: (
        <div className="space-y-4">
          <ul className="space-y-3 text-gray-700">
            <li>• <span className="font-semibold">Crowds:</span> Private beaches quieter than public ones</li>
            <li>• <span className="font-semibold">Connectivity:</span> Strong Wi-Fi in resorts, weaker outside</li>
            <li>• <span className="font-semibold">Driving:</span> Roads get busy at night — avoid long drives after dark</li>
            <li>• <span className="font-semibold">Packing:</span> Bring sunscreen, hats, swim shoes for rocky patches</li>
            <li>• <span className="font-semibold">Budget:</span> Prices are significantly higher in July–August</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative h-[70vh] overflow-hidden">
          <div className="absolute inset-0">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/attached_assets/northcoast_1751038997736.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/20 via-blue-500/30 to-blue-900/50"></div>
            {/* Wave overlay effect */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
          </div>
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                Travel Tips for Egypt's North Coast
              </h1>
              <p className="text-xl md:text-2xl font-light opacity-90">
                Essential advice for a Mediterranean escape in Egypt
              </p>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 sm:px-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-cyan-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 12c0 1.654 4.03 3 9 3s9-1.346 9-3c0 0 0 3 0 3 0 1.654-4.03 3-9 3s-9-1.346-9-3c0 0 0-3 0-3z"/>
                    <ellipse cx="12" cy="9" rx="9" ry="3"/>
                  </svg>
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-cyan-300 to-transparent"></div>
              </div>
              <p className="text-lg leading-relaxed text-gray-700">
                Egypt's North Coast, stretching along the Mediterranean, is a sun-soaked paradise of turquoise waters, lively resorts, and family-friendly retreats. Whether you're drawn by history at El Alamein, luxury beach clubs in Marassi, or tranquil bays like Almaza, the North Coast offers relaxation and entertainment in equal measure. Here are essential tips for your visit.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              
              {/* Tips Cards */}
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-serif font-bold text-solei-navy mb-8">Essential Travel Tips</h2>
                
                <div className="space-y-6">
                  {tips.map((tip, index) => (
                    <Card 
                      key={tip.id} 
                      className={`${tip.bgColor} border-none shadow-md hover:shadow-lg transition-shadow duration-200`}
                    >
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-4 text-left">
                          <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
                            <tip.icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-xl font-semibold text-solei-navy">{tip.title}</h3>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {tip.content}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Callout Boxes */}
                <div className="mt-12 space-y-6">
                  <Alert className="bg-blue-50 border-blue-200">
                    <Shell className="h-5 w-5 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <span className="font-semibold">💡 Did You Know?</span> Al-Alamein's battle shaped WWII history. The museum offers fascinating insights into this pivotal moment.
                    </AlertDescription>
                  </Alert>

                  <Alert className="bg-cyan-50 border-cyan-200">
                    <Anchor className="h-5 w-5 text-cyan-600" />
                    <AlertDescription className="text-cyan-800">
                      <span className="font-semibold">🌊 Beach Tip:</span> The North Coast's white sand beaches are some of Egypt's finest. Visit early morning for the best photos and fewer crowds.
                    </AlertDescription>
                  </Alert>

                  <Alert className="bg-blue-50 border-blue-200">
                    <Shell className="h-5 w-5 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <span className="font-semibold">🏖️ Resort Insider:</span> Many luxury resorts offer day passes for non-guests. Perfect for sampling amenities before booking a stay.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              {/* Side Gallery */}
              <div className="lg:col-span-1">
                <h3 className="text-2xl font-serif font-bold text-solei-navy mb-6">Coastal Highlights</h3>
                
                <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="relative h-64">
                    {galleryImages[currentImageIndex].type === 'video' ? (
                      <video
                        className="w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                        key={currentImageIndex}
                      >
                        <source src={galleryImages[currentImageIndex].src} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={galleryImages[currentImageIndex].src}
                        alt={galleryImages[currentImageIndex].alt}
                        className="w-full h-full object-cover"
                      />
                    )}
                    
                    {/* Navigation buttons */}
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 rounded-full p-2 transition-all duration-200"
                      data-testid="gallery-prev"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 rounded-full p-2 transition-all duration-200"
                      data-testid="gallery-next"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Image indicators */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                      {galleryImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all duration-200 ${
                            index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                          }`}
                          data-testid={`gallery-indicator-${index}`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-semibold text-solei-navy">{galleryImages[currentImageIndex].title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{galleryImages[currentImageIndex].alt}</p>
                  </div>
                </div>

                {/* Quick Tips Card */}
                <Card className="mt-8 bg-gradient-to-br from-cyan-50 to-blue-50">
                  <CardHeader>
                    <CardTitle className="text-solei-navy flex items-center gap-2">
                      <Star className="w-5 h-5 text-cyan-500" />
                      Quick Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-cyan-500 mt-1">•</span>
                      <span>Best beaches: Marassi, Almaza, Sidi Heneish</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-cyan-500 mt-1">•</span>
                      <span>Peak season: June to September</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-cyan-500 mt-1">•</span>
                      <span>Currency: Egyptian pounds preferred</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-cyan-500 mt-1">•</span>
                      <span>Driving: Desert Road is fastest route</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/attached_assets/sunset-yacht-ride_1754269442675.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-900/70 via-red-900/50 to-orange-900/70"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto text-center px-6 sm:px-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Book your North Coast stay today
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Discover luxury resorts, pristine beaches, and Mediterranean elegance along Egypt's stunning coastline.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/north-coast">
                <Button 
                  size="lg" 
                  className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-8 py-3"
                  data-testid="cta-explore-resorts"
                >
                  Explore Coastal Resorts
                </Button>
              </Link>
              <Link href="/get-quote">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-3"
                  data-testid="cta-get-quote"
                >
                  Get Custom Quote
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Closing Note */}
        <section className="py-16 bg-gradient-to-b from-white to-cyan-50">
          <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-serif font-bold text-solei-navy mb-4">Egypt's Mediterranean Playground</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                The North Coast is Egypt's Mediterranean playground — glamorous yet versatile, historic yet modern. With these tips, you'll enjoy the coast's best beaches, resorts, and cultural sites with confidence.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}