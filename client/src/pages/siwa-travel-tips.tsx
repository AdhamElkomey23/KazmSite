import Layout from "@/components/layout/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Plane, Sun, Users, Building, Star, Utensils, Lightbulb, Palmtree } from "lucide-react";

export default function SiwaTravelTips() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    {
      src: "/attached_assets/Salt Lake Float Therapy_1751926016176.mp4",
      alt: "Cleopatra's Spring - Natural pool for refreshing dip",
      title: "Cleopatra's Spring",
      type: "video"
    },
    {
      src: "/attached_assets/oracle-temple-ruins.jpg", 
      alt: "Oracle Temple of Amun - Sacred site linked to Alexander the Great",
      title: "Oracle Temple",
      type: "image"
    },
    {
      src: "/attached_assets/shali-fortress-ruins.jpg",
      alt: "Shali Fortress - Medieval mud city ruins",
      title: "Shali Fortress", 
      type: "image"
    },
    {
      src: "/attached_assets/siwa_1751042722081.mp4",
      alt: "Sand dunes of Siwa Oasis",
      title: "Great Sand Sea",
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
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">From Cairo:</h4>
            <p className="text-gray-700">About 9–10 hours by road. Private 4x4 or van transfer is the safest and most comfortable option.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">From Marsa Matrouh:</h4>
            <p className="text-gray-700">Around 6–7 hours drive.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Flights:</h4>
            <p className="text-gray-700">Currently no scheduled flights; only occasional private charters.</p>
          </div>
        </div>
      )
    },
    {
      id: "best-time",
      icon: Sun,
      title: "Best Time to Visit 🌤️",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">October–April:</h4>
            <p className="text-gray-700">Mild, pleasant weather perfect for exploration.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Avoid July–August:</h4>
            <p className="text-gray-700">Extreme desert heat (over 40°C).</p>
          </div>
          <div className="bg-solei-gold/10 p-4 rounded-lg">
            <h4 className="font-semibold text-solei-navy mb-2">Bonus:</h4>
            <p className="text-gray-700">October hosts the Siwa Oasis Festival, a unique cultural celebration.</p>
          </div>
        </div>
      )
    },
    {
      id: "culture-etiquette",
      icon: Users,
      title: "Local Culture & Etiquette 🤝",
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">Siwa's people are Berber/Amazigh with distinct customs.</p>
          <ul className="space-y-2 text-gray-700">
            <li>• Dress modestly, especially women (cover shoulders and knees)</li>
            <li>• Always ask before photographing locals</li>
            <li>• Friday is a holy day; many shops and services may pause midday</li>
            <li>• Respect local traditions and sacred sites</li>
          </ul>
        </div>
      )
    },
    {
      id: "accommodation",
      icon: Building,
      title: "Accommodation 🏨",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Eco-lodges:</h4>
            <p className="text-gray-700">Stay in mud-brick resorts like Adrère Amellal or Taziry for an unplugged, candle-lit experience.</p>
          </div>
          <div>
            <h4 className="font-semibold text-solei-navy mb-2">Guesthouses:</h4>
            <p className="text-gray-700">Family-run stays offer authentic hospitality.</p>
          </div>
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <p className="text-amber-800 font-medium">📅 Book early in festival seasons.</p>
          </div>
        </div>
      )
    },
    {
      id: "experiences",
      icon: Star,
      title: "Must-Try Experiences 🌟",
      content: (
        <div className="space-y-4">
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-solei-gold">💧</span>
              <div>
                <span className="font-semibold">Cleopatra's Spring:</span> Natural pool for a refreshing dip.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-solei-gold">🏊‍♀️</span>
              <div>
                <span className="font-semibold">Salt Lakes:</span> Float effortlessly in therapeutic waters.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-solei-gold">🏛️</span>
              <div>
                <span className="font-semibold">Oracle Temple of Amun:</span> Sacred site linked to Alexander the Great.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-solei-gold">🏰</span>
              <div>
                <span className="font-semibold">Shali Fortress:</span> Wander ruins of Siwa's medieval mud city.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-solei-gold">🏜️</span>
              <div>
                <span className="font-semibold">Desert Adventures:</span> Sandboarding, dune safaris, stargazing.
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
      content: (
        <div className="space-y-4">
          <ul className="space-y-3 text-gray-700">
            <li>• Try Siwan dates and olives</li>
            <li>• Tagines cooked in sand ovens — a local specialty</li>
            <li>• Refresh with hibiscus tea or date juice</li>
            <li>• Carry a reusable bottle to cut down plastic waste</li>
          </ul>
        </div>
      )
    },
    {
      id: "practical-tips",
      icon: Lightbulb,
      title: "Practical Tips 💡",
      content: (
        <div className="space-y-4">
          <ul className="space-y-3 text-gray-700">
            <li>• <span className="font-semibold">Cash only:</span> ATMs are scarce</li>
            <li>• <span className="font-semibold">Limited Wi-Fi:</span> Embrace digital detox</li>
            <li>• <span className="font-semibold">Health:</span> Bring medicine; nearest hospital is hours away</li>
            <li>• <span className="font-semibold">Respect nature:</span> Do not remove salt crystals or fossils</li>
            <li>• <span className="font-semibold">Bring layers:</span> Nights can be cold even in spring</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-solei-cream">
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
              <source src="/attached_assets/Salt Lake Float Therapy_1751926016176.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                Travel Tips for Siwa Oasis
              </h1>
              <p className="text-xl md:text-2xl font-light opacity-90">
                Practical advice for Egypt's hidden desert gem
              </p>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="relative py-16 bg-gradient-to-b from-solei-cream to-white">
          <div className="absolute inset-0 opacity-10">
            <img 
              src="/attached_assets/siwa_1751042722081.mp4" 
              alt="Siwa village background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <p className="text-lg leading-relaxed text-gray-700">
                Siwa Oasis is Egypt's hidden gem — a tranquil desert sanctuary steeped in history, culture, and breathtaking landscapes. From floating in crystalline salt lakes to wandering the ruins of the Oracle Temple where Alexander the Great was crowned, Siwa offers travellers a unique blend of adventure, relaxation, and timeless traditions. Here are the most practical and insightful tips to make the most of your visit.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              
              {/* Tips Accordion */}
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-serif font-bold text-solei-navy mb-8">Essential Travel Tips</h2>
                
                <Accordion type="multiple" className="space-y-4">
                  {tips.map((tip) => (
                    <AccordionItem 
                      key={tip.id} 
                      value={tip.id}
                      className="border border-gray-200 rounded-lg bg-white shadow-sm"
                    >
                      <AccordionTrigger className="px-6 py-4 hover:no-underline">
                        <div className="flex items-center gap-4 text-left">
                          <div className="flex-shrink-0 w-10 h-10 bg-solei-gold/10 rounded-full flex items-center justify-center">
                            <tip.icon className="w-5 h-5 text-solei-gold" />
                          </div>
                          <h3 className="text-lg font-semibold text-solei-navy">{tip.title}</h3>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        {tip.content}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                {/* Callout Boxes */}
                <div className="mt-12 space-y-6">
                  <Alert className="bg-amber-50 border-amber-200">
                    <Palmtree className="h-5 w-5 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      <span className="font-semibold">🌟 Insider Tip:</span> Float at dawn in the salt lakes for the most magical experience. The morning light creates incredible reflections and the water is at its calmest.
                    </AlertDescription>
                  </Alert>

                  <Alert className="bg-blue-50 border-blue-200">
                    <Palmtree className="h-5 w-5 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <span className="font-semibold">🏜️ Desert Safety:</span> Always travel with a local guide for desert excursions. The landscape can be disorienting and weather conditions change rapidly.
                    </AlertDescription>
                  </Alert>

                  <Alert className="bg-green-50 border-green-200">
                    <Palmtree className="h-5 w-5 text-green-600" />
                    <AlertDescription className="text-green-800">
                      <span className="font-semibold">🌱 Eco-Conscious Travel:</span> Siwa is committed to sustainable tourism. Choose eco-lodges, minimize plastic use, and respect the delicate desert ecosystem.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              {/* Side Gallery */}
              <div className="lg:col-span-1">
                <h3 className="text-2xl font-serif font-bold text-solei-navy mb-6">Must-See Locations</h3>
                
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
                <Card className="mt-8 bg-gradient-to-br from-solei-gold/5 to-solei-cream/50">
                  <CardHeader>
                    <CardTitle className="text-solei-navy flex items-center gap-2">
                      <Star className="w-5 h-5 text-solei-gold" />
                      Quick Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-solei-gold mt-1">•</span>
                      <span>Best photos: Golden hour in the salt lakes</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-solei-gold mt-1">•</span>
                      <span>Pack sunscreen and a hat for desert sun</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-solei-gold mt-1">•</span>
                      <span>Learn basic Arabic greetings</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-solei-gold mt-1">•</span>
                      <span>Bring cash in Egyptian pounds</span>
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
            <img
              src="/attached_assets/siwa_1751042722081.mp4"
              alt="Night sky over the Great Sand Sea"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto text-center px-6 sm:px-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Plan your Siwa escape with us
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let us craft your perfect desert adventure. From luxury eco-lodges to authentic cultural experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/siwa-sanctuary">
                <Button 
                  size="lg" 
                  className="bg-solei-gold hover:bg-solei-gold/90 text-white font-semibold px-8 py-3"
                  data-testid="cta-explore-siwa"
                >
                  Explore Siwa Hotels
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
        <section className="py-16 bg-gradient-to-b from-white to-solei-cream">
          <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-serif font-bold text-solei-navy mb-4">A Journey Into Timeless Beauty</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Siwa Oasis is more than a destination — it's a journey into a slower, purer rhythm of life. With these tips, you'll travel prepared and ready to embrace one of Egypt's most mystical landscapes.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}