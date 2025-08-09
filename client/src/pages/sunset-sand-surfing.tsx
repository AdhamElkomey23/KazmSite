import { useState, useEffect } from 'react';
import Layout from "@/components/layout/layout";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useQuery } from '@tanstack/react-query';
import { 
  Clock, 
  Users, 
  Star, 
  MapPin, 
  Thermometer, 
  Mountain, 
  Sparkles, 
  Heart, 
  Phone, 
  Mail, 
  Calendar,
  Plus,
  Minus,
  X,
  Check,
  Info,
  Sun,
  Sunset,
  Wind,
  Activity
} from 'lucide-react';

// Import images
import heroImage from "@assets/hero-image_1753576015270.png";
import sandBoardingImage from "@assets/sand-boarding_1753576015281.png";
import sunsetImage from "@assets/wonderful-sunset_1753576015282.png";

// Helper function to calculate pricing based on guest count
function calculatePrice(experience: any, guestCount: number): number {
  if (!experience) return 0;
  
  // Check for tiered pricing first
  const tierKeys = ['priceFor2', 'priceFor3', 'priceFor4', 'priceFor5', 'priceFor6', 'priceFor7', 'priceFor8'];
  const tierKey = tierKeys[guestCount - 2]; // Adjust for array indexing
  
  if (guestCount >= 2 && guestCount <= 8 && tierKey && experience[tierKey]) {
    // Tiered pricing is per-person price, multiply by guest count for total
    return parseFloat(experience[tierKey]) * guestCount;
  }
  
  // Fall back to base price per person
  return parseFloat(experience.pricePerPerson || 0) * guestCount;
}

// Experience data
const experienceData = {
  title: "Sunset Sand-Surfing",
  category: "Adventure",
  basePrice: 85,
  pricePerPerson: 85,
  duration: "2-3 hours",
  maxGuests: 8,
  minAge: 12,
  difficulty: "Beginner-Friendly",
  summary: "Carve graceful arcs down golden dunes as the sun sets over Siwa's Great Sand Sea.",
  description: "Experience the exhilarating thrill of sand-surfing through the windswept dunes of the Great Sand Sea as the desert transforms into shades of gold and rose during sunset. After a 4×4 transfer from your Siwa lodging, expert Bedouin guides will teach you sandboarding techniques before you tackle the rolling slopes. Between runs, sip traditional mint tea and sample local dates atop dune crests as twilight settles over the Western Desert.",
  highlights: [
    "Sandboard down golden dunes at sunset",
    "Expert Bedouin guide instruction",
    "4×4 desert transfer included",
    "Traditional mint tea and dates",
    "Spectacular sunset photography",
    "Cultural desert experience"
  ],
  included: [
    "Round-trip 4×4 desert transport",
    "Professional sandboard and safety gear",
    "Expert Bedouin guide service",
    "Basic technique instruction",
    "Traditional Siwan mint tea service",
    "Local dates and light refreshments",
    "Safety helmet and protective pads"
  ],
  whatToBring: [
    "Comfortable athletic clothing",
    "Closed-toe shoes (sneakers recommended)",
    "Sunglasses and hat",
    "Sunscreen (SPF 30+)",
    "Camera for sunset photos",
    "Light jacket for evening cooldown"
  ],
  bestTimes: [
    { time: "Golden Hour", period: "4:00 PM - 7:00 PM", description: "Perfect timing for sunset surfing and magical desert colors" },
    { time: "Private Sessions", period: "Flexible timing", description: "Customizable for optimal sunset timing and personalized instruction" }
  ],
  thrillFactors: [
    "Adrenaline rush of dune descent",
    "Master balance and control techniques",
    "Experience weightless gliding sensation",
    "Build confidence with progressive slopes",
    "Create unforgettable sunset memories",
    "Connect with ancient desert traditions"
  ]
};

// Gallery images
const galleryMedia = [
  { type: 'image', src: heroImage, title: 'Bedouin Guides with Sandboards' },
  { type: 'image', src: sandBoardingImage, title: 'Sand-Surfing Action' },
  { type: 'image', src: sunsetImage, title: 'Desert Sunset Silhouette' }
];

interface BookingData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  message: string;
}

export default function SunsetSandSurfing() {
  const [selectedMedia, setSelectedMedia] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [guests, setGuests] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: 'golden-hour',
    guests: 1,
    message: ''
  });

  const { toast } = useToast();

  // Fetch experience data from API
  const { data: apiExperience, isLoading: experienceLoading } = useQuery({
    queryKey: ['/api/experiences/sunset-sand-surfing'],
    retry: false,
  });

  useEffect(() => {
    setBookingData(prev => ({ ...prev, guests }));
  }, [guests]);

  const calculateTotalPrice = (guestCount: number): number => {
    if (apiExperience) {
      return calculatePrice(apiExperience, guestCount);
    }
    return experienceData.pricePerPerson * guestCount;
  };

  const handleBooking = () => {
    // Simulate booking submission
    toast({
      title: "Booking Request Sent!",
      description: "We'll contact you within 24 hours to confirm your sunset sand-surfing adventure.",
    });
    setBookingOpen(false);
    
    // Reset form
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: 'golden-hour',
      guests: 1,
      message: ''
    });
  };

  const adjustGuests = (increment: boolean) => {
    if (increment && guests < experienceData.maxGuests) {
      setGuests(guests + 1);
    } else if (!increment && guests > 1) {
      setGuests(guests - 1);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
            <Badge className="mb-4 bg-orange-600 hover:bg-orange-700 text-white border-none">
              {experienceData.category} Experience
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {experienceData.title}
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
              {experienceData.summary}
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-400" />
                <span>{experienceData.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-400" />
                <span>Up to {experienceData.maxGuests} guests</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-400" />
                <span>{experienceData.difficulty}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-orange-400" />
                <span>Ages {experienceData.minAge}+</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => setBookingOpen(true)}
              >
                Book Adventure - ${calculateTotalPrice(guests)}
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white bg-white/10 text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold rounded-full shadow-lg transition-all duration-300 backdrop-blur-sm"
                onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>

            {/* Guest Counter */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className="text-white/80">Guests:</span>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 rounded-full p-0 text-white hover:bg-white/20"
                  onClick={() => adjustGuests(false)}
                  disabled={guests <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-semibold text-white">{guests}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 rounded-full p-0 text-white hover:bg-white/20"
                  onClick={() => adjustGuests(true)}
                  disabled={guests >= experienceData.maxGuests}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Gallery */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Desert Adventure Gallery
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience the thrill and beauty of sand-surfing through stunning desert landscapes
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {galleryMedia.map((media, index) => (
                <div 
                  key={index}
                  className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedMedia(index)}
                >
                  <img 
                    src={media.src} 
                    alt={media.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg mb-1">{media.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Details */}
        <section id="details" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Adventure Details
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to know for your sunset sand-surfing experience
              </p>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="included">What's Included</TabsTrigger>
                <TabsTrigger value="preparation">Preparation</TabsTrigger>
                <TabsTrigger value="timing">Best Times</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8">
                <Card>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Desert Sand-Surfing Experience</h3>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                      {experienceData.description}
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-orange-600" />
                          Experience Highlights
                        </h4>
                        <ul className="space-y-2">
                          {experienceData.highlights.map((highlight, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-600">
                              <Check className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Activity className="w-5 h-5 text-orange-600" />
                          Thrill Factors
                        </h4>
                        <ul className="space-y-2">
                          {experienceData.thrillFactors.map((factor, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-600">
                              <Heart className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                              <span>{factor}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="included" className="space-y-6">
                <Card>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      {experienceData.included.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preparation" className="space-y-6">
                <Card>
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">What to Bring</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      {experienceData.whatToBring.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Info className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timing" className="space-y-6">
                {experienceData.bestTimes.map((timeSlot, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-orange-100 p-3 rounded-full">
                          <Sunset className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{timeSlot.time}</h4>
                          <p className="text-orange-600 font-medium mb-2">{timeSlot.period}</p>
                          <p className="text-gray-600">{timeSlot.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Pricing & Booking */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Ready for Your Desert Adventure?
            </h2>
            
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-8 mb-8">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-orange-600 mb-2">
                  ${calculateTotalPrice(guests)}
                </div>
                <div className="text-gray-600">
                  {guests} {guests === 1 ? 'traveler' : 'travelers'} × ${apiExperience?.pricePerPerson || experienceData.pricePerPerson} per person
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600 mb-6">
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{experienceData.duration}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>Max {experienceData.maxGuests} guests</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span>{experienceData.difficulty}</span>
                </div>
              </div>

              <Button 
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => setBookingOpen(true)}
              >
                Book Your Adventure
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="experience-level">
                <AccordionTrigger className="text-left">
                  Do I need sandboarding experience?
                </AccordionTrigger>
                <AccordionContent>
                  No experience necessary! Our expert Bedouin guides provide complete instruction on basic techniques including stance, stopping, and turning. The experience is designed for beginners while still being thrilling for experienced riders.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="safety">
                <AccordionTrigger className="text-left">
                  Is sandboarding safe?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, safety is our top priority. We provide helmets and protective pads, and our guides select appropriate dunes based on your skill level. The sand provides a softer landing than snow, making it safer than traditional snowboarding.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="weather">
                <AccordionTrigger className="text-left">
                  What if weather conditions aren't suitable?
                </AccordionTrigger>
                <AccordionContent>
                  We monitor weather conditions closely. If strong winds or sandstorms make the experience unsafe or unenjoyable, we'll reschedule your session or provide a full refund.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="fitness">
                <AccordionTrigger className="text-left">
                  What fitness level is required?
                </AccordionTrigger>
                <AccordionContent>
                  Moderate fitness is recommended as you'll need to walk up dunes between runs. However, we can adjust the experience based on your fitness level and provide rest breaks as needed.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="duration">
                <AccordionTrigger className="text-left">
                  How long is the actual sandboarding time?
                </AccordionTrigger>
                <AccordionContent>
                  The full experience lasts 2-3 hours, including transport, instruction, multiple sandboarding runs, and tea service. Active boarding time is typically 60-90 minutes with breaks for photos and refreshments.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Booking Modal */}
        <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Book Sunset Sand-Surfing</DialogTitle>
              <DialogDescription>
                Fill out the details below and we'll contact you to confirm your desert adventure.
              </DialogDescription>
              <div className="bg-orange-50 p-4 rounded-lg mt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-700">
                    ${calculateTotalPrice(bookingData.guests)}
                  </div>
                  <div className="text-sm text-orange-600">
                    {apiExperience && bookingData.guests >= 2 && apiExperience[`priceFor${bookingData.guests}`] ? (
                      `${bookingData.guests} ${bookingData.guests === 1 ? 'traveler' : 'travelers'} × $${apiExperience[`priceFor${bookingData.guests}`]}`
                    ) : (
                      `${bookingData.guests} ${bookingData.guests === 1 ? 'traveler' : 'travelers'} × $${apiExperience?.pricePerPerson || experienceData.pricePerPerson}`
                    )}
                  </div>
                </div>
              </div>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={bookingData.name}
                    onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={bookingData.email}
                    onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={bookingData.phone}
                    onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="date">Preferred Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="time">Preferred Time</Label>
                  <select
                    id="time"
                    value={bookingData.time}
                    onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="golden-hour">Golden Hour (4:00 PM - 7:00 PM)</option>
                    <option value="private">Private Session (Flexible)</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="guests">Number of Guests *</Label>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (bookingData.guests > 1) {
                          setBookingData({...bookingData, guests: bookingData.guests - 1});
                        }
                      }}
                      disabled={bookingData.guests <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      max={experienceData.maxGuests}
                      value={bookingData.guests}
                      onChange={(e) => setBookingData({...bookingData, guests: parseInt(e.target.value) || 1})}
                      className="text-center"
                      required
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (bookingData.guests < experienceData.maxGuests) {
                          setBookingData({...bookingData, guests: bookingData.guests + 1});
                        }
                      }}
                      disabled={bookingData.guests >= experienceData.maxGuests}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="message">Special Requests or Questions</Label>
                <Textarea
                  id="message"
                  value={bookingData.message}
                  onChange={(e) => setBookingData({...bookingData, message: e.target.value})}
                  placeholder="Any special requests or questions about the experience?"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setBookingOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleBooking} className="bg-orange-600 hover:bg-orange-700">
                  Send Booking Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}