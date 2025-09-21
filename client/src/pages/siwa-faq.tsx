import Layout from "@/components/layout/layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin, Sun, Users, Building, Star, DollarSign, Lightbulb, Info } from "lucide-react";

export default function SiwaFAQ() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    {
      src: "/attached_assets/siwa-shali-resort-_1751832607933.jpg",
      alt: "Shali Fortress - Ancient mud-brick citadel",
      title: "Shali Fortress",
      type: "image"
    },
    {
      src: "/attached_assets/oracle-temple_1754746042801.jpg",
      alt: "Oracle Temple of Amun - Sacred ancient site",
      title: "Oracle Temple",
      type: "image"
    },
    {
      src: "/attached_assets/Salt Lake Float Therapy_1751926016176.mp4",
      alt: "Salt lakes of Siwa Oasis - Natural floating experience",
      title: "Salt Lakes",
      type: "video"
    },
    {
      src: "/attached_assets/siwa_1751042722081.mp4",
      alt: "Desert dunes surrounding Siwa Oasis",
      title: "Desert Dunes",
      type: "video"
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
      questions: [
        {
          q: "Where is Siwa Oasis located?",
          a: "Siwa Oasis is in Egypt's Western Desert, about 750 km from Cairo and close to the Libyan border."
        },
        {
          q: "Is Siwa Oasis safe to visit?",
          a: "Yes, Siwa is safe for travellers. The community is welcoming, and tourism is a major livelihood. The main challenge is remoteness, so plan transport and health needs in advance."
        },
        {
          q: "How do I get to Siwa Oasis?",
          a: (
            <div className="space-y-2">
              <p>You can reach Siwa by:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Private car or 4x4 (9–10 hrs from Cairo)</li>
                <li>Bus service from Cairo or Alexandria</li>
                <li>Transfer from Marsa Matrouh (6–7 hrs)</li>
              </ul>
              <p className="text-sm text-gray-600">Currently, there are no regular flights.</p>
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
      questions: [
        {
          q: "When is the best time to visit Siwa?",
          a: "October to April, when temperatures are mild (20–28°C). Avoid July–August, when desert heat is extreme (40°C+)."
        },
        {
          q: "What should I pack for Siwa?",
          a: (
            <div className="space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li>Light, breathable clothing for the day</li>
                <li>Warm layers for cool nights</li>
                <li>Swimwear for salt lakes and springs</li>
                <li>Sunscreen, hat, reusable water bottle, and sturdy sandals</li>
              </ul>
            </div>
          )
        }
      ]
    },
    {
      id: "culture",
      icon: Users,
      title: "Culture & Local Life",
      emoji: "🤝",
      questions: [
        {
          q: "What language is spoken in Siwa?",
          a: "Siwi (a Berber/Amazigh language) is widely spoken, alongside Arabic. English is understood in hotels and tourist areas."
        },
        {
          q: "Are there cultural rules I should know?",
          a: (
            <div className="space-y-2">
              <p>Yes, please follow these guidelines:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Dress modestly (cover shoulders and knees)</li>
                <li>Ask before photographing locals</li>
                <li>Respect Friday prayers — services may pause midday</li>
              </ul>
            </div>
          )
        },
        {
          q: "What festivals happen in Siwa?",
          a: "The Siwa Oasis Festival, usually in October, celebrates peace, unity, and Berber traditions at the Mountain of the Dead."
        }
      ]
    },
    {
      id: "accommodation",
      icon: Building,
      title: "Accommodation & Food",
      emoji: "🏨",
      questions: [
        {
          q: "Where should I stay in Siwa?",
          a: (
            <div className="space-y-2">
              <p>Options include:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><strong>Eco-lodges</strong> (Adrère Amellal, Taziry) for luxury off-grid stays</li>
                <li><strong>Guesthouses</strong> for budget-friendly authenticity</li>
              </ul>
            </div>
          )
        },
        {
          q: "What food is Siwa known for?",
          a: (
            <div className="space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li>Dates and olives (Siwa exports some of the best in Egypt)</li>
                <li>Tagines cooked in sand ovens</li>
                <li>Herbal teas and fresh juices</li>
              </ul>
            </div>
          )
        }
      ]
    },
    {
      id: "activities",
      icon: Star,
      title: "Activities & Attractions",
      emoji: "🌟",
      questions: [
        {
          q: "What are the top things to do in Siwa?",
          a: (
            <div className="space-y-2">
              <ul className="list-disc list-inside space-y-1">
                <li>Float in the salt lakes</li>
                <li>Swim in Cleopatra's Spring</li>
                <li>Explore the Shali Fortress</li>
                <li>Visit the Oracle Temple of Amun</li>
                <li>Go on a desert safari for sandboarding and stargazing</li>
              </ul>
            </div>
          )
        },
        {
          q: "Can I visit Siwa on a short trip?",
          a: "Due to long travel times, Siwa is best enjoyed with at least 3–4 nights."
        }
      ]
    },
    {
      id: "practical",
      icon: Lightbulb,
      title: "Practical Advice",
      emoji: "💡",
      questions: [
        {
          q: "Are credit cards accepted in Siwa?",
          a: "Mostly no. ATMs are limited and often unreliable. Bring sufficient Egyptian pounds in cash."
        },
        {
          q: "Is internet available in Siwa?",
          a: "Wi-Fi is patchy. Many eco-lodges have no internet — perfect for a digital detox."
        },
        {
          q: "What about health facilities?",
          a: "Siwa has basic clinics, but serious cases require transfer to Marsa Matrouh or Cairo. Carry necessary medicines."
        },
        {
          q: "Can I drink the tap water?",
          a: "No. Always drink bottled or filtered water."
        },
        {
          q: "How many days should I spend in Siwa?",
          a: "Minimum 3 nights, ideally 4–5 to enjoy both cultural and desert experiences."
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
            backgroundImage: `url('/attached_assets/siwa-desert_1754736103389.jpg')`,
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-solei-navy/60"></div>
        </div>
        
        {/* Floating salt lake overlay image */}
        <div 
          className="absolute top-20 right-10 w-96 h-64 bg-cover bg-center rounded-2xl shadow-2xl opacity-80 hidden lg:block"
          style={{
            backgroundImage: `url('/attached_assets/salt-lake_1752975614632.jpg')`,
            transform: 'rotate(3deg)',
          }}
        />
        
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <div className="bg-black/20 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight text-white drop-shadow-lg">
              Siwa Oasis FAQ
            </h1>
            <div className="w-24 h-1 bg-solei-gold mx-auto mb-6 rounded-full"></div>
            <p className="text-xl md:text-2xl lg:text-3xl mb-8 font-medium text-white/95 leading-relaxed">
              Your ultimate guide to Egypt's mystical desert oasis
            </p>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know for an unforgettable journey to the Western Desert's hidden gem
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
      <section className="py-16 bg-gradient-to-b from-solei-beige/30 to-white relative">
        <div 
          className="absolute inset-0 opacity-5 bg-repeat bg-center"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23DC834E' fill-opacity='0.4'%3E%3Cpath d='M30 30c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12 12-5.373 12-12zm12 0c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12 12-5.373 12-12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed">
              Planning a trip to Siwa Oasis? This mystical desert destination in Egypt is unlike anywhere else — 
              serene landscapes, ancient temples, and unique cultural traditions. To help you prepare, we've compiled 
              the most frequently asked questions about visiting Siwa, covering everything from transport and safety 
              to food and culture.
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
                  <div key={section.id} className="bg-white rounded-lg shadow-sm border border-gray-100">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-solei-gold/20 rounded-full flex items-center justify-center">
                          <section.icon className="w-5 h-5 text-solei-gold" />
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
                  <Alert className="bg-solei-beige/20 border-solei-gold border-l-4 border-l-solei-gold">
                    <Star className="h-4 w-4 text-solei-gold" />
                    <AlertDescription className="text-gray-800">
                      <strong>Insider Tip:</strong> Float at dawn in the salt lakes when the water is crystal clear and the morning light creates magical reflections.
                    </AlertDescription>
                  </Alert>

                  <Alert className="bg-amber-50 border-amber-200 border-l-4 border-l-amber-500">
                    <Info className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-amber-800">
                      <strong>Important:</strong> Siwa is a conservative community. Respectful dress and behavior ensure a warm welcome from locals.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </div>

            {/* Image Gallery - Right side */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <h3 className="text-xl font-semibold text-solei-navy mb-4">Siwa Highlights</h3>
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
                        index === currentImageIndex ? 'bg-solei-gold' : 'bg-gray-300'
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
      <section className="relative py-16 bg-gradient-to-b from-solei-navy to-black text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('/attached_assets/siwa-desert-at-night_1752963245791.jpg')`
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Ready to explore Siwa?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let us craft your journey to Egypt's most mystical desert oasis
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/siwa-sanctuary">
              <Button 
                size="lg" 
                className="bg-solei-gold hover:bg-solei-gold/90 text-solei-navy font-medium px-8 py-3"
                data-testid="button-view-siwa-tours"
              >
                View Siwa Tours
              </Button>
            </Link>
            <Link href="/get-quote">
              <Button 
                size="lg" 
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-solei-navy px-8 py-3"
                data-testid="button-get-quote"
              >
                Get Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}