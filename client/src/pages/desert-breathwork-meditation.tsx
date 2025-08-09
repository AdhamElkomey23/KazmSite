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
  Wind, 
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
  Moon,
  Waves,
  Brain,
  Flower
} from 'lucide-react';

// Import images
import coverImage from "@assets/cover_1753577650258.jpg";
import meditationImage from "@assets/meditation_1753577650273.jpg";
import yogaInDesertImage from "@assets/yoga-in-the-desert_1753577650274.jpg";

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
  title: "Desert Breathwork Meditation",
  category: "Wellness & Mindfulness",
  basePrice: 75,
  pricePerPerson: 75,
  duration: "1.5-2 hours",
  maxGuests: 8,
  minAge: 16,
  difficulty: "All levels",
  summary: "Unlock deep relaxation and mental clarity through guided breathwork in the profound silence of Siwa's golden dunes.",
  description: "Immerse yourself in the stillness of the Western Desert with our Desert Breathwork Meditation. As the golden dunes of Siwa stretch to the horizon, this guided session blends ancient breathing techniques with the profound silence of the sands, unlocking deep relaxation and mental clarity.",
  highlights: [
    "Guided pranayama breathwork sequences",
    "Secluded dune overlook setting",
    "Sound healing with desert instruments",
    "Grounding practice in warm sand",
    "Herbal tea ceremony with local botanicals",
    "Sunrise or sunset timing options"
  ],
  included: [
    "Round-trip 4×4 desert transport",
    "Certified breathwork facilitator",
    "Yoga mats, cushions and blankets",
    "Sound healing elements (drums, chimes, flutes)",
    "Herbal tea ceremony with desert herbs",
    "Grounding ritual and mindfulness practice",
    "Small group experience (max 8 people)"
  ],
  whatToBring: [
    "Comfortable loose-fitting clothing",
    "Light jacket for morning/evening sessions",
    "Water bottle",
    "Sunglasses and hat",
    "Open mind and willingness to breathe",
    "Journal (optional for reflection)"
  ],
  bestTimes: [
    { time: "Sunrise Session", period: "5:30 AM - 7:30 AM", description: "Perfect for setting intentions and greeting the day with clarity" },
    { time: "Sunset Session", period: "5:00 PM - 7:00 PM", description: "Ideal for releasing tension and connecting with desert tranquility" }
  ],
  wellnessBenefits: [
    "Reduced stress and anxiety levels",
    "Improved focus and mental clarity",
    "Enhanced emotional regulation",
    "Deeper connection with nature",
    "Increased energy and vitality",
    "Better sleep quality and relaxation"
  ]
};

// Gallery images
const galleryMedia = [
  { type: 'image', src: coverImage, title: 'Desert Sunset Meditation Setting' },
  { type: 'image', src: meditationImage, title: 'Individual Breathwork Practice' },
  { type: 'image', src: yogaInDesertImage, title: 'Group Desert Meditation' }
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

export default function DesertBreathworkMeditation() {
  const [selectedMedia, setSelectedMedia] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [guests, setGuests] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: 'sunrise',
    guests: 1,
    message: ''
  });

  const { toast } = useToast();

  // Fetch experience data from API
  const { data: apiExperience, isLoading: experienceLoading } = useQuery({
    queryKey: ['/api/experiences/desert-breathwork-meditation'],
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
      description: "We'll contact you within 24 hours to confirm your desert breathwork meditation session.",
    });
    setBookingOpen(false);
    
    // Reset form
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: 'sunrise',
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
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${coverImage})` }}
          >
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
          
          <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
            <Badge className="mb-4 bg-amber-600 hover:bg-amber-700 text-white border-none">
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
                <Clock className="w-5 h-5 text-amber-400" />
                <span>{experienceData.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                <span>Up to {experienceData.maxGuests} guests</span>
              </div>
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-amber-400" />
                <span>{experienceData.difficulty}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400" />
                <span>Ages {experienceData.minAge}+</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => setBookingOpen(true)}
              >
                Book Session - ${calculateTotalPrice(guests)}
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
                Mindfulness Journey Gallery
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover the transformative power of breathwork in the serene desert landscape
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
        <section id="details" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Session Details
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to know for your transformative breathwork experience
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
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Desert Breathwork Experience</h3>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6">
                      {experienceData.description}
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                          <Wind className="w-5 h-5 text-amber-600" />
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
                          <Brain className="w-5 h-5 text-amber-600" />
                          Wellness Benefits
                        </h4>
                        <ul className="space-y-2">
                          {experienceData.wellnessBenefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-600">
                              <Heart className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                              <span>{benefit}</span>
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
                        <div className="bg-amber-100 p-3 rounded-full">
                          {timeSlot.time.includes('Sunrise') ? (
                            <Sun className="w-6 h-6 text-amber-600" />
                          ) : (
                            <Moon className="w-6 h-6 text-amber-600" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{timeSlot.time}</h4>
                          <p className="text-amber-600 font-medium mb-2">{timeSlot.period}</p>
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
              Ready for Your Mindfulness Journey?
            </h2>
            
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 mb-8">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-amber-600 mb-2">
                  ${calculateTotalPrice(guests)}
                </div>
                <div className="text-gray-600">
                  {guests} {guests === 1 ? 'participant' : 'participants'} × ${apiExperience?.pricePerPerson || experienceData.pricePerPerson} per person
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
                  <Brain className="w-4 h-4" />
                  <span>{experienceData.difficulty}</span>
                </div>
              </div>

              <Button 
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => setBookingOpen(true)}
              >
                Book Your Session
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
                  Do I need breathwork experience?
                </AccordionTrigger>
                <AccordionContent>
                  No experience necessary! Our certified facilitator will guide you through each technique, adapting the session to accommodate beginners and experienced practitioners alike. We'll start with basic breathing patterns and progress naturally.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="health-conditions">
                <AccordionTrigger className="text-left">
                  Are there any health restrictions?
                </AccordionTrigger>
                <AccordionContent>
                  Breathwork is generally safe for most people. However, please inform us if you have cardiovascular conditions, respiratory issues, pregnancy, or anxiety disorders. Our facilitator can modify techniques to ensure your safety and comfort.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="what-to-expect">
                <AccordionTrigger className="text-left">
                  What should I expect during the session?
                </AccordionTrigger>
                <AccordionContent>
                  You'll experience guided breathing exercises, periods of meditation, sound healing elements, and grounding practices. Some participants feel deeply relaxed, while others experience emotional releases or heightened awareness. All responses are normal and beneficial.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="weather-conditions">
                <AccordionTrigger className="text-left">
                  What if weather conditions aren't suitable?
                </AccordionTrigger>
                <AccordionContent>
                  We monitor weather carefully and will reschedule if conditions are unsafe or uncomfortable. Strong winds or extreme temperatures may require moving to an alternative protected desert location or full rescheduling.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="after-effects">
                <AccordionTrigger className="text-left">
                  How will I feel after the session?
                </AccordionTrigger>
                <AccordionContent>
                  Most participants report feeling deeply relaxed, mentally clear, and emotionally balanced. Some experience increased energy, while others feel peacefully tired. These effects can last several days, and we provide integration tips to extend the benefits.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Booking Modal */}
        <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Book Desert Breathwork Meditation</DialogTitle>
              <DialogDescription>
                Fill out the details below and we'll contact you to confirm your transformative breathwork session.
              </DialogDescription>
              <div className="bg-amber-50 p-4 rounded-lg mt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-700">
                    ${calculateTotalPrice(bookingData.guests)}
                  </div>
                  <div className="text-sm text-amber-600">
                    {apiExperience && bookingData.guests >= 2 && apiExperience[`priceFor${bookingData.guests}`] ? (
                      `${bookingData.guests} ${bookingData.guests === 1 ? 'participant' : 'participants'} × $${apiExperience[`priceFor${bookingData.guests}`]}`
                    ) : (
                      `${bookingData.guests} ${bookingData.guests === 1 ? 'participant' : 'participants'} × $${apiExperience?.pricePerPerson || experienceData.pricePerPerson}`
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="sunrise">Sunrise Session (5:30 AM - 7:30 AM)</option>
                    <option value="sunset">Sunset Session (5:00 PM - 7:00 PM)</option>
                    <option value="private">Private Session (Flexible)</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="guests">Number of Participants *</Label>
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
                <Label htmlFor="message">Special Requests or Health Considerations</Label>
                <Textarea
                  id="message"
                  value={bookingData.message}
                  onChange={(e) => setBookingData({...bookingData, message: e.target.value})}
                  placeholder="Any health conditions, experience level, or special requests we should know about?"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setBookingOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleBooking} className="bg-amber-600 hover:bg-amber-700">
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