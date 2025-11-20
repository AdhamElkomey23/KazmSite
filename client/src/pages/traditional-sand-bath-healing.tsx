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
  Moon,
  Waves,
  Leaf,
  Shield
} from 'lucide-react';

// Import images
import heroImage from "@assets/hero-image_1758254792611.jpg";
import cardImage from "@assets/card-and-on-page_1758254792611.jpg";
import onPageImage from "@assets/-on-page-image_1758254792607.jpg";
import placeItImage from "@assets/place-it-on-the-page_1758254792611.jpg";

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
  title: "Traditional Sand Bath Healing",
  category: "Ancient Wellness",
  basePrice: 55,
  pricePerPerson: 55,
  duration: "45-60 minutes",
  maxGuests: 6,
  minAge: 16,
  difficulty: "Relaxing",
  temperature: "45°C",
  summary: "Ancient therapeutic practice using naturally heated desert sand with powerful healing properties.",
  description: "Siwa Oasis is one of those places that hold a very special kind of power, a very special kind of magic. The Amazighis knew this when they settled here many hundreds of years ago, so did Alexander the Great, and so does anyone who visits the secluded oasis today. Experience this traditional healing method where you're buried in naturally heated sand that has absorbed the sun's energy. The therapy improves circulation, relieves joint pain, and detoxifies the body through ancient desert wisdom.",
  highlights: [
    "Traditional Siwi healing technique passed down through generations",
    "Naturally heated desert sand with therapeutic minerals",
    "Beneficial for rheumatism and neuromuscular conditions",
    "Detoxification through intensive sweating",
    "Improved circulation and joint pain relief", 
    "Connection to ancient Egyptian and Berber healing traditions"
  ],
  included: [
    "Experienced Siwi healing practitioner",
    "Preparation of special sand beds",
    "Protective shade and hydration support",
    "Post-treatment relaxation time",
    "Traditional herbal tea ceremony",
    "Consultation on treatment benefits",
    "Transport to Gebel Dakrour healing grounds"
  ],
  whatToBring: [
    "Comfortable clothing that can be removed easily",
    "Light cotton garments for after treatment",
    "Open mind to ancient healing practices",
    "Sunglasses and hat for desert conditions",
    "Water bottle for hydration",
    "Camera for memorable moments (optional)"
  ],
  bestTimes: [
    { time: "Morning Session", period: "9:00 AM - 10:00 AM", description: "Ideal for gentle introduction to sand therapy" },
    { time: "Midday Session", period: "12:00 PM - 1:00 PM", description: "Traditional timing when sand reaches optimal healing temperature" }
  ],
  wellnessBenefits: [
    "Improved blood circulation and lymphatic drainage",
    "Relief from joint pain and arthritis symptoms",
    "Detoxification through deep sweating",
    "Reduced muscle tension and stiffness",
    "Enhanced mineral absorption through skin",
    "Traditional healing connection to desert wisdom"
  ]
};

// Gallery images
const galleryMedia = [
  { type: 'image', src: heroImage, title: 'Traditional Sand Bath Preparation' },
  { type: 'image', src: cardImage, title: 'Ancient Healing Setup' },
  { type: 'image', src: onPageImage, title: 'Therapeutic Sand Application' },
  { type: 'image', src: placeItImage, title: 'Hands-on Healing Technique' }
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

export default function TraditionalSandBathHealing() {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [currentExperience, setCurrentExperience] = useState<any>(null);
  const { toast } = useToast();

  const [bookingData, setBookingData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    message: ''
  });

  // Fetch experience data from API
  const { data: experience } = useQuery({
    queryKey: ['/api/experiences', 'traditional-sand-bath-healing'],
    select: (data) => data || experienceData
  });

  useEffect(() => {
    if (experience) {
      setCurrentExperience(experience);
    }
  }, [experience]);

  const handleBooking = async () => {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'experience_booking',
          experience: experienceData.title,
          name: bookingData.name,
          email: bookingData.email,
          phone: bookingData.phone,
          date: bookingData.date,
          time: bookingData.time,
          guests: bookingData.guests,
          message: bookingData.message,
          totalPrice: calculatePrice(currentExperience || experienceData, bookingData.guests)
        }),
      });

      if (response.ok) {
        toast({
          title: "Booking Request Sent!",
          description: "We'll contact you within 24 hours to confirm your Traditional Sand Bath Healing experience.",
        });
        setShowBookingModal(false);
        setBookingData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          guests: 2,
          message: ''
        });
      } else {
        throw new Error('Failed to send booking');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send booking request. Please try again.",
        variant: "destructive",
      });
    }
  };

  const totalPrice = calculatePrice(currentExperience || experienceData, bookingData.guests);

  return (
    <Layout>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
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
                <Thermometer className="w-5 h-5 text-amber-400" />
                <span>{experienceData.temperature}</span>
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
                onClick={() => setShowBookingModal(true)}
                data-testid="button-book-healing"
              >
                Book Healing - ${totalPrice}
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white bg-white/10 text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold rounded-full shadow-lg transition-all duration-300 backdrop-blur-sm"
                onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="button-learn-more"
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
                  onClick={() => setBookingData(prev => ({ ...prev, guests: Math.max(1, prev.guests - 1) }))}
                  disabled={bookingData.guests <= 1}
                  data-testid="button-decrease-guests"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-semibold text-white">{bookingData.guests}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 rounded-full p-0 text-white hover:bg-white/20"
                  onClick={() => setBookingData(prev => ({ ...prev, guests: Math.min(experienceData.maxGuests, prev.guests + 1) }))}
                  disabled={bookingData.guests >= experienceData.maxGuests}
                  data-testid="button-increase-guests"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* About Section */}
              <section>
                <h2 className="text-3xl font-serif font-bold text-solei-navy mb-6">About This Experience</h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  <p>{experienceData.description}</p>
                  <p>
                    From the deserts of Morocco to the sands of Siwa, the ritual of burying people in the hot desert sand is believed to help treat chronic pain disorders like rheumatism and neuromuscular diseases, as well as a host of other ailments. In the middle of the scorching summer, experienced Siwis take patients to a designated spot in the desert, usually Gebel Dakrour, and begin preparing special pits for the healing sessions.
                  </p>
                </div>
              </section>

              {/* Gallery Section */}
              <section>
                <h2 className="text-3xl font-serif font-bold text-solei-navy mb-6">Experience Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {galleryMedia.map((media, index) => (
                    <div 
                      key={index}
                      className="relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer group"
                      onClick={() => setSelectedImageIndex(index)}
                    >
                      <img 
                        src={media.src} 
                        alt={media.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    </div>
                  ))}
                </div>
              </section>

              {/* Highlights & Benefits */}
              <section>
                <Tabs defaultValue="highlights" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="highlights">Highlights</TabsTrigger>
                    <TabsTrigger value="benefits">Health Benefits</TabsTrigger>
                    <TabsTrigger value="included">What's Included</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="highlights" className="mt-6">
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-solei-navy mb-4">Experience Highlights</h3>
                        <ul className="space-y-3">
                          {experienceData.highlights.map((highlight, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <Star className="w-5 h-5 text-solei-gold mt-0.5 flex-shrink-0" />
                              <span className="text-gray-600">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="benefits" className="mt-6">
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-solei-navy mb-4">Wellness Benefits</h3>
                        <ul className="space-y-3">
                          {experienceData.wellnessBenefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <Heart className="w-5 h-5 text-solei-coral mt-0.5 flex-shrink-0" />
                              <span className="text-gray-600">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="included" className="mt-6">
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-solei-navy mb-4">What's Included</h3>
                        <ul className="space-y-3">
                          {experienceData.included.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-600">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </section>

              {/* FAQ Section */}
              <section>
                <h2 className="text-3xl font-serif font-bold text-solei-navy mb-6">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="safety">
                    <AccordionTrigger className="text-left">
                      Is sand bath healing safe?
                    </AccordionTrigger>
                    <AccordionContent>
                      Yes, this traditional healing practice has been used safely for centuries. Our experienced Siwi practitioners monitor the entire process, provide shade for your head, and ensure proper hydration. Sessions are limited to 10-15 minutes to ensure safety and comfort.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="conditions">
                    <AccordionTrigger className="text-left">
                      What conditions can sand bath therapy help with?
                    </AccordionTrigger>
                    <AccordionContent>
                      Traditional sand bath therapy is believed to help with rheumatism, arthritis, joint pain, circulation issues, and muscle tension. However, this is a traditional wellness practice and should not replace medical treatment. Please consult your doctor if you have specific health concerns.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="preparation">
                    <AccordionTrigger className="text-left">
                      How should I prepare for the experience?
                    </AccordionTrigger>
                    <AccordionContent>
                      Wear comfortable, loose clothing that can be easily removed. Bring a light cotton garment for after the treatment. Stay well-hydrated before the session and inform us of any medical conditions or concerns.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="seasons">
                    <AccordionTrigger className="text-left">
                      When is the best time for sand bath therapy?
                    </AccordionTrigger>
                    <AccordionContent>
                      While traditionally performed in summer when sand reaches optimal temperatures, we offer modified sessions year-round. Morning sessions (9-10 AM) are gentler, while midday sessions (12-1 PM) provide the traditional intensive experience.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </section>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <Card className="shadow-lg">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-3xl font-bold text-solei-navy mb-2">
                        ${experienceData.basePrice}
                        <span className="text-base font-normal text-gray-500"> per person</span>
                      </div>
                      <div className="flex items-center justify-center gap-1 text-yellow-500 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-500">Traditional Healing Experience</p>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-solei-teal" />
                        <span>Duration: {experienceData.duration}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-solei-teal" />
                        <span>Max {experienceData.maxGuests} guests</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-solei-teal" />
                        <span>Gebel Dakrour, Siwa Oasis</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Thermometer className="w-4 h-4 text-solei-teal" />
                        <span>Traditional heated sand therapy</span>
                      </div>
                    </div>

                    <Button 
                      onClick={() => setShowBookingModal(true)}
                      className="w-full bg-solei-coral hover:bg-red-500 text-white font-semibold py-3 mb-4"
                      data-testid="button-book-sand-bath"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Book This Experience
                    </Button>

                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-2">Questions about this experience?</p>
                      <div className="flex items-center justify-center gap-4 text-sm">
                        <a href="tel:+201206887575" className="flex items-center gap-1 text-solei-teal hover:underline">
                          <Phone className="w-3 h-3" />
                          Call Us
                        </a>
                        <a href="mailto:hello@lasolei.com" className="flex items-center gap-1 text-solei-teal hover:underline">
                          <Mail className="w-3 h-3" />
                          Email
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Best Times Card */}
                <Card className="mt-6 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-solei-navy mb-4">Best Times</h3>
                    <div className="space-y-4">
                      {experienceData.bestTimes.map((timeSlot, index) => (
                        <div key={index} className="border-l-4 border-solei-gold pl-4">
                          <div className="font-medium text-solei-navy">{timeSlot.time}</div>
                          <div className="text-sm text-gray-500 mb-1">{timeSlot.period}</div>
                          <div className="text-sm text-gray-600">{timeSlot.description}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
          <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-serif text-solei-navy">
                Book Traditional Sand Bath Healing
              </DialogTitle>
              <DialogDescription>
                Fill out the form below and we'll contact you to confirm your booking.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={bookingData.name}
                    onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="space-y-2">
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

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <select
                    id="time"
                    value={bookingData.time}
                    onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-solei-teal focus:border-solei-teal"
                  >
                    <option value="">Select time</option>
                    <option value="morning">Morning (9:00 AM)</option>
                    <option value="midday">Midday (12:00 PM)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Number of Guests</Label>
                <div className="flex items-center gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setBookingData({...bookingData, guests: Math.max(1, bookingData.guests - 1)})}
                    disabled={bookingData.guests <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="text-lg font-semibold w-8 text-center">{bookingData.guests}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setBookingData({...bookingData, guests: Math.min(experienceData.maxGuests, bookingData.guests + 1)})}
                    disabled={bookingData.guests >= experienceData.maxGuests}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="text-sm text-gray-500">
                  Total: ${totalPrice} ({bookingData.guests} × ${experienceData.basePrice})
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Special Requests or Questions</Label>
                <Textarea
                  id="message"
                  value={bookingData.message}
                  onChange={(e) => setBookingData({...bookingData, message: e.target.value})}
                  placeholder="Any special requests, dietary requirements, or questions..."
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleBooking}
                  disabled={!bookingData.name || !bookingData.email || !bookingData.date}
                  className="flex-1 bg-solei-coral hover:bg-red-500"
                >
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