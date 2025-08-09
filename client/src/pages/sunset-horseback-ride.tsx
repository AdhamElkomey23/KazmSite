import { useState, useRef } from "react";
import { Clock, MapPin, Calendar, Star, Heart, Share2, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Layout from "@/components/layout/layout";
import { useToast } from "@/hooks/use-toast";

// Import hero images for the gallery
import heroImage1 from "@assets/sunset-horse riding_1754739000614.jpg";
import heroImage2 from "@assets/2-horses_1754739000602.jpg";
import heroImage3 from "@assets/pretty-horse_1754739000610.jpg";
import heroImage4 from "@assets/quite-ride-in-siwa_1754739000612.jpg";

export default function SunsetHorsebackRide() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [bookingStep, setBookingStep] = useState<'details' | 'confirmation'>('details');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  // Hero gallery images
  const heroImages = [
    { src: heroImage1, alt: "Sunset horseback ride silhouettes" },
    { src: heroImage2, alt: "Two riders at sunset with desert setup" },
    { src: heroImage3, alt: "White Arabian horse galloping in desert" },
    { src: heroImage4, alt: "Peaceful ride through palm groves" }
  ];

  const experience = {
    title: "Sunset Horseback Ride",
    subtitle: "Pure Desert Poetry",
    price: 95,
    duration: "2.5 hours",
    category: "Romance & Adventure",
    location: "Siwa Oasis, Egypt",
    rating: 4.9,
    reviews: 127,
    bestMonths: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
    highlights: [
      "Private horseback journey through date palm groves",
      "Expert guide with traditional Arabian horses",
      "Hidden vantage points for golden sunset views",
      "Traditional Siwan refreshments included",
      "Professional photography session",
      "Stargazing as twilight deepens"
    ]
  };

  const pricingTiers = [
    { guests: "1 Guest", basePrice: 95, popular: false },
    { guests: "2 Guests", basePrice: 85, popular: true },
    { guests: "3-4 Guests", basePrice: 80, popular: false },
    { guests: "5-6 Guests", basePrice: 75, popular: false }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const calculateTotalPrice = () => {
    const tier = pricingTiers.find(t => {
      const [min, max] = t.guests.includes('-') 
        ? t.guests.split(' ')[0].split('-').map(Number)
        : [parseInt(t.guests), parseInt(t.guests)];
      return guests >= min && guests <= (max || min);
    }) || pricingTiers[0];
    
    return tier.basePrice * guests;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingStep === 'details') {
      setBookingStep('confirmation');
    } else {
      toast({
        title: "Booking Request Sent!",
        description: "We'll contact you within 24 hours to confirm your sunset horseback ride.",
      });
      setBookingStep('details');
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your interest. We'll respond within 24 hours.",
    });
    setContactForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Cinematic Hero Section */}
        <section className="relative h-screen overflow-hidden">
          {/* Image Gallery */}
          <div className="absolute inset-0">
            <img
              src={heroImages[currentImageIndex].src}
              alt={heroImages[currentImageIndex].alt}
              className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          </div>

          {/* Gallery Navigation */}
          <div className="absolute top-1/2 left-6 transform -translate-y-1/2 z-10">
            <Button
              onClick={prevImage}
              size="lg"
              className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white rounded-full w-12 h-12 p-0"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
          </div>
          <div className="absolute top-1/2 right-6 transform -translate-y-1/2 z-10">
            <Button
              onClick={nextImage}
              size="lg"
              className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white rounded-full w-12 h-12 p-0"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Gallery Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          {/* Hero Content */}
          <div className="absolute inset-0 flex items-center justify-center text-center z-5">
            <div className="max-w-4xl mx-auto px-6">
              <Badge className="mb-6 bg-amber-600/80 text-white border-amber-500/50 backdrop-blur-sm">
                {experience.category}
              </Badge>
              <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight">
                {experience.title}
              </h1>
              <p className="text-2xl md:text-3xl text-amber-200 mb-8 font-light italic">
                {experience.subtitle}
              </p>
              <div className="flex items-center justify-center gap-8 text-white/90 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">{experience.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span className="font-medium">{experience.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{experience.rating} ({experience.reviews} reviews)</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-semibold rounded-full"
                  onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book Experience - From $95
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-6 py-4 rounded-full"
                >
                  <Share2 className="w-5 h-5 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Story Section */}
        <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                  An Intimate Journey Through Time
                </h2>
                <div className="w-24 h-1 bg-amber-600 mx-auto mb-8" />
              </div>
              
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                <p className="text-xl text-amber-800 font-medium mb-8 italic text-center">
                  "Your journey begins beneath the swaying palms, where the scent of date trees mingles with the warm desert breeze."
                </p>
                
                <div className="grid md:grid-cols-2 gap-16 items-start">
                  <div className="space-y-6">
                    <p>
                      As you ride out of the oasis, the golden light softens, and the horizon begins to glow with the colours of an approaching sunset. The world around you feels still—except for the rhythmic sound of your horse's hooves on the sand and the gentle swish of its tail.
                    </p>
                    <p>
                      Soon, the open desert unfolds before you, a vast canvas of rippling dunes and shimmering salt lakes. Your guide, an expert horseman, leads you to hidden vantage points where the setting sun spills molten gold across the sands.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <p>
                      In the distance, the silhouette of a galloping Arabian horse captures the spirit of freedom that defines Siwa. As twilight deepens, you ride alongside your partner or alone with your thoughts, the desert painted in hues of amber, rose, and violet.
                    </p>
                    <p>
                      The first stars begin to appear, and the air cools, wrapping you in the serenity only the desert can offer. It's not just a ride—it's an intimate, timeless moment where you feel a profound connection to the land, the horse beneath you, and the person beside you.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Highlights */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-serif font-bold text-center text-gray-900 mb-16">
                What Makes This Experience Special
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {experience.highlights.map((highlight, index) => (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                        <Heart className="w-6 h-6 text-amber-600" />
                      </div>
                      <p className="text-gray-800 font-medium">{highlight}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing & Booking Section */}
        <section id="booking" className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                  Book Your Sunset Journey
                </h2>
                <p className="text-xl text-gray-600">
                  Choose your preferred group size for the best experience
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Pricing Tiers */}
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Pricing Options</h3>
                  <div className="space-y-4">
                    {pricingTiers.map((tier, index) => (
                      <Card key={index} className={`border-2 transition-all duration-200 hover:shadow-md ${
                        tier.popular ? 'border-amber-500 bg-amber-50' : 'border-gray-200'
                      }`}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-3">
                                <h4 className="text-lg font-semibold text-gray-900">{tier.guests}</h4>
                                {tier.popular && (
                                  <Badge className="bg-amber-600 text-white">Most Popular</Badge>
                                )}
                              </div>
                              <p className="text-gray-600">per person</p>
                            </div>
                            <div className="text-right">
                              <p className="text-3xl font-bold text-amber-600">${tier.basePrice}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Booking Form */}
                <div>
                  <Card className="shadow-xl">
                    <CardContent className="p-8">
                      {bookingStep === 'details' ? (
                        <form onSubmit={handleBookingSubmit} className="space-y-6">
                          <div className="text-center mb-6">
                            <h3 className="text-2xl font-semibold text-gray-900 mb-2">Reserve Your Experience</h3>
                            <p className="text-4xl font-bold text-amber-600">${calculateTotalPrice()}</p>
                            <p className="text-gray-600">Total for {guests} {guests === 1 ? 'guest' : 'guests'}</p>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="date">Preferred Date</Label>
                              <Input
                                id="date"
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                required
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label htmlFor="guests">Number of Guests</Label>
                              <Input
                                id="guests"
                                type="number"
                                min="1"
                                max="8"
                                value={guests}
                                onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                                required
                                className="mt-1"
                              />
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="name">Full Name</Label>
                              <Input id="name" required className="mt-1" />
                            </div>
                            <div>
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" type="email" required className="mt-1" />
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" type="tel" required className="mt-1" />
                          </div>

                          <div>
                            <Label htmlFor="requests">Special Requests (Optional)</Label>
                            <Textarea 
                              id="requests" 
                              placeholder="Any dietary restrictions, celebration details, or specific preferences..."
                              className="mt-1"
                            />
                          </div>

                          <Button 
                            type="submit" 
                            className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 text-lg font-semibold"
                          >
                            Continue to Confirmation
                          </Button>
                        </form>
                      ) : (
                        <div className="text-center space-y-6">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </div>
                          <h3 className="text-2xl font-semibold text-gray-900">Booking Request Submitted!</h3>
                          <p className="text-gray-600">
                            Thank you for choosing our sunset horseback ride. We'll contact you within 24 hours to confirm your booking and provide detailed meeting instructions.
                          </p>
                          <div className="bg-amber-50 p-6 rounded-lg text-left">
                            <h4 className="font-semibold text-gray-900 mb-2">What happens next:</h4>
                            <ul className="space-y-2 text-gray-600">
                              <li>• Personal confirmation call within 24 hours</li>
                              <li>• Detailed meeting location and preparation guide</li>
                              <li>• Weather contingency plan if needed</li>
                              <li>• Photography package options</li>
                            </ul>
                          </div>
                          <Button 
                            onClick={() => setBookingStep('details')}
                            variant="outline" 
                            className="border-amber-600 text-amber-600 hover:bg-amber-50"
                          >
                            Book Another Experience
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8">
                Questions About Your Desert Journey?
              </h2>
              <p className="text-xl text-gray-600 mb-12">
                Our desert experts are here to help you plan the perfect sunset horseback experience.
              </p>
              
              <div className="grid md:grid-cols-2 gap-12">
                <Card className="shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-6">Send us a message</h3>
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="Your name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                          required
                        />
                        <Input
                          type="email"
                          placeholder="Your email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                          required
                        />
                      </div>
                      <Input
                        placeholder="Phone number"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      />
                      <Textarea
                        placeholder="How can we help you create the perfect desert experience?"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                        rows={4}
                        required
                      />
                      <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Best Time to Visit</h3>
                    <div className="flex flex-wrap gap-2">
                      {experience.bestMonths.map((month) => (
                        <Badge key={month} variant="outline" className="border-amber-600 text-amber-600">
                          {month}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">What to Bring</h3>
                    <ul className="text-left text-gray-600 space-y-2">
                      <li>• Comfortable clothing suitable for riding</li>
                      <li>• Closed-toe shoes or riding boots</li>
                      <li>• Sunglasses and sun protection</li>
                      <li>• Camera for capturing magical moments</li>
                      <li>• Light jacket for cooler evening temperatures</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Experience Level</h3>
                    <p className="text-gray-600 text-left">
                      Suitable for beginners and experienced riders. Our gentle Arabian horses and expert guides ensure a safe, comfortable journey for all skill levels.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}