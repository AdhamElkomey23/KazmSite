import Layout from "@/components/layout/layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin, Sun, Building, Utensils, Star, Lightbulb, Info, Anchor } from "lucide-react";

export default function NorthCoastFAQ() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    {
      src: "/attached_assets/Address beach Resort _1758144493080.jpg",
      alt: "Luxury resort pools with Mediterranean views",
      title: "Resort Poolside",
      type: "image"
    },
    {
      src: "/attached_assets/ El Alamein's WWII _1758262774770.jpg",
      alt: "Al Alamein WWII Museum - Historic battle site",
      title: "Al Alamein Museum",
      type: "image"
    },
    {
      src: "/attached_assets/el gouna nightlife_1754270925465.mp4",
      alt: "Beach club nightlife and entertainment",
      title: "Marina Nightlife",
      type: "video"
    },
    {
      src: "/attached_assets/Pristine Beaches_1758262774773.jpg",
      alt: "Pristine Mediterranean beaches and turquoise waters",
      title: "Pristine Beaches",
      type: "image"
    }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const faqSections = [
    {
      id: "general",
      icon: MapPin,
      title: "General Questions",
      emoji: "🗺️",
      bgColor: "bg-white",
      questions: [
        {
          q: "Where is the North Coast in Egypt?",
          a: "The North Coast stretches along the Mediterranean, from Alexandria in the east to Marsa Matrouh in the west. Popular spots include Al Alamein, Marassi, Sidi Abdel Rahman, Almaza Bay, and Ras El Hekma."
        },
        {
          q: "Is the North Coast safe for tourists?",
          a: "Yes. It's one of Egypt's most popular vacation areas, with secure resorts and family-friendly environments. Standard precautions apply when driving long distances."
        },
        {
          q: "How do I get to the North Coast?",
          a: (
            <div className="space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li><strong>From Cairo:</strong> 3–4 hours by car via the Cairo–Alexandria Desert Road</li>
                <li><strong>Nearest airports:</strong> Borg El Arab (for Alexandria/Al Alamein) and Marsa Matrouh (for western resorts)</li>
                <li><strong>Transport:</strong> Car hire is recommended; taxis are limited</li>
              </ul>
            </div>
          )
        }
      ]
    },
    {
      id: "weather",
      icon: Sun,
      title: "Best Time & Weather",
      emoji: "🌤️",
      bgColor: "bg-cyan-50",
      questions: [
        {
          q: "When is the best time to visit the North Coast?",
          a: (
            <div className="space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li><strong>June–September:</strong> Peak season with lively nightlife, beach clubs, and crowded resorts</li>
                <li><strong>May & October:</strong> Warm weather, fewer crowds, lower prices</li>
                <li><strong>Winter:</strong> Some resorts close, but it's great for peaceful stays</li>
              </ul>
            </div>
          )
        },
        {
          q: "What should I pack for the North Coast?",
          a: "Light summer clothes, swimwear, sunblock, hats, and beach sandals. Nights may get breezy near the water, so bring a light jacket."
        }
      ]
    },
    {
      id: "accommodation",
      icon: Building,
      title: "Accommodation & Resorts",
      emoji: "🏨",
      bgColor: "bg-white",
      questions: [
        {
          q: "What are the best resorts on the North Coast?",
          a: (
            <div className="space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Luxury:</strong> Rixos Al Alamein, Address Beach Resort, Al Alamein Hotel</li>
                <li><strong>Boutique:</strong> Casa Cook, Soul Luxury Resort</li>
                <li><strong>Family-Friendly:</strong> JAZ Almaza Bay, Vida Marina</li>
              </ul>
            </div>
          )
        },
        {
          q: "Should I book in advance?",
          a: "Yes. July and August are peak months and prices often double. Booking early ensures availability and better rates."
        }
      ]
    },
    {
      id: "dining",
      icon: Utensils,
      title: "Food & Dining",
      emoji: "🍴",
      bgColor: "bg-blue-50",
      questions: [
        {
          q: "What food is the North Coast famous for?",
          a: "Fresh Mediterranean seafood such as grilled sea bass, calamari, and shrimp tagines. Resorts also serve international cuisine, but don't miss local Egyptian dishes like feteer meshaltet (layered pastry) or grilled kofta."
        },
        {
          q: "Are there restaurants outside the resorts?",
          a: "Yes. Marina, Marassi, and Sidi Abdel Rahman have vibrant dining scenes, with everything from fine dining to casual cafés."
        }
      ]
    },
    {
      id: "activities",
      icon: Star,
      title: "Activities & Experiences",
      emoji: "🌟",
      bgColor: "bg-white",
      questions: [
        {
          q: "What can I do besides the beach?",
          a: (
            <div className="space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li>Explore Al Alamein WWII Museum and cemeteries</li>
                <li>Enjoy water sports like parasailing, kitesurfing, or sailing</li>
                <li>Shop and dine at Marassi Marina</li>
                <li>Take a day trip to Alexandria or Siwa Oasis</li>
              </ul>
            </div>
          )
        },
        {
          q: "Is nightlife popular in the North Coast?",
          a: "Yes. The Sahel is famous for beach clubs, live music, and DJ nights during summer. Marina El Alamein and Marassi are nightlife hubs."
        }
      ]
    },
    {
      id: "practical",
      icon: Lightbulb,
      title: "Practical Advice",
      emoji: "💡",
      bgColor: "bg-cyan-50",
      questions: [
        {
          q: "Is the North Coast expensive?",
          a: "Prices are highest in July–August, especially for accommodation. Off-season rates (May, September, October) are more affordable."
        },
        {
          q: "Are ATMs and credit cards accepted?",
          a: "Yes. Resorts and restaurants widely accept cards. ATMs are available in most towns and compounds."
        },
        {
          q: "Is Wi-Fi available?",
          a: "Strong Wi-Fi in resorts, patchier coverage in public beaches or remote areas."
        },
        {
          q: "How long should I stay at the North Coast?",
          a: "4–7 nights is ideal to combine beach relaxation, day trips, and nightlife."
        },
        {
          q: "Is it suitable for families?",
          a: "Absolutely. Many resorts cater specifically to families with kids' clubs, pools, and family rooms."
        }
      ]
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: `url('/attached_assets/Address beach Resort _1758144493080.jpg')`,
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/30 via-blue-400/20 to-blue-600/40"></div>
        </div>
        
        {/* Floating pool overlay image */}
        <div 
          className="absolute top-20 right-10 w-96 h-64 bg-cover bg-center rounded-2xl shadow-2xl opacity-90 hidden lg:block border-4 border-white/30"
          style={{
            backgroundImage: `url('/attached_assets/sunset-pool_1753545430992.jpg')`,
            transform: 'rotate(-2deg)',
          }}
        />
        
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight text-white drop-shadow-lg">
              North Coast FAQ
            </h1>
            <div className="w-24 h-1 bg-cyan-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-xl md:text-2xl lg:text-3xl mb-8 font-medium text-white/95 leading-relaxed">
              Everything you need to know about Egypt's Mediterranean paradise
            </p>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Your complete guide to the Sahel's turquoise waters, luxury resorts, and vibrant beach culture
            </p>
          </div>
        </div>
        
        {/* Animated scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Introduction Block */}
      <section className="py-16 bg-gradient-to-b from-cyan-50/50 to-white relative">
        {/* Wave pattern divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg 
            className="relative block w-full h-12" 
            data-name="Layer 1" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
          >
            <path 
              d="M0,0V6c0,21.6,291,111,741,110S1200,27.6,1200,6V0Z" 
              className="fill-cyan-100/30"
            />
          </svg>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed">
              Egypt's North Coast (Sahel) is the Mediterranean at its finest — turquoise waters, endless beaches, 
              luxury resorts, and vibrant nightlife. Whether you're planning a summer holiday or a family-friendly 
              retreat, here are the most common questions travellers ask, answered in detail.
            </p>
          </div>
        </div>
      </section>

      {/* Main FAQ Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* FAQ Accordion - Left side */}
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {faqSections.map((section) => (
                  <div key={section.id} className={`${section.bgColor} rounded-lg shadow-sm border border-gray-100`}>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
                          <section.icon className="w-5 h-5 text-cyan-600" />
                        </div>
                        <h2 className="text-2xl font-semibold text-solei-navy">
                          {section.emoji} {section.title}
                        </h2>
                      </div>
                      
                      <Accordion type="multiple" className="w-full">
                        {section.questions.map((faq, index) => (
                          <AccordionItem key={index} value={`${section.id}-${index}`} className="border-b border-gray-100">
                            <AccordionTrigger className="text-left hover:no-underline py-4">
                              <span className="font-medium text-gray-900">{faq.q}</span>
                            </AccordionTrigger>
                            <AccordionContent className="pb-4">
                              <div className="text-gray-700 leading-relaxed">
                                {typeof faq.a === 'string' ? faq.a : faq.a}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </div>
                ))}

                {/* Callout Highlights */}
                <div className="space-y-4 mt-8">
                  <Alert className="bg-blue-50 border-cyan-500 border-l-4 border-l-cyan-500">
                    <Anchor className="h-4 w-4 text-cyan-600" />
                    <AlertDescription className="text-blue-800">
                      <strong>Did You Know?</strong> Al Alamein's WWII battlefields shaped global history. The museum houses authentic artifacts and tells the story of this pivotal desert campaign.
                    </AlertDescription>
                  </Alert>

                  <Alert className="bg-cyan-50 border-blue-400 border-l-4 border-l-blue-400">
                    <Info className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <strong>Insider Tip:</strong> Visit during shoulder seasons (May or October) for perfect weather, fewer crowds, and significantly lower prices at luxury resorts.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </div>

            {/* Image Gallery - Right side */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <h3 className="text-xl font-semibold text-solei-navy mb-4">North Coast Highlights</h3>
                <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                  <div className="relative aspect-square">
                    {galleryImages[currentImageIndex].type === 'video' ? (
                      <video
                        src={galleryImages[currentImageIndex].src}
                        className="w-full h-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                        data-testid="gallery-video"
                      />
                    ) : (
                      <img
                        src={galleryImages[currentImageIndex].src}
                        alt={galleryImages[currentImageIndex].alt}
                        className="w-full h-full object-cover"
                        data-testid="gallery-image"
                      />
                    )}
                    
                    {/* Navigation buttons */}
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                      data-testid="gallery-prev"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                      data-testid="gallery-next"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 mb-1">
                      {galleryImages[currentImageIndex].title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {galleryImages[currentImageIndex].alt}
                    </p>
                  </div>
                </div>

                {/* Gallery dots */}
                <div className="flex justify-center gap-2 mt-4">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-cyan-500' : 'bg-gray-300'
                      }`}
                      data-testid={`gallery-dot-${index}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 bg-gradient-to-b from-cyan-600 to-blue-700 text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('/attached_assets/sunset-pool_1753545430992.jpg')`
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Plan your North Coast escape with us
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Discover Egypt's Mediterranean paradise where luxury meets history
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/north-coast">
              <Button 
                size="lg" 
                className="bg-cyan-400 hover:bg-cyan-300 text-blue-900 font-medium px-8 py-3"
                data-testid="button-explore-resorts"
              >
                Explore Resorts
              </Button>
            </Link>
            <Link href="/get-quote">
              <Button 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-700 px-8 py-3"
                data-testid="button-view-tours"
              >
                View Tours
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}