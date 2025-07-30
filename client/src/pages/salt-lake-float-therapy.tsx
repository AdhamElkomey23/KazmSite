import { useState, useEffect } from 'react';
import Layout from "@/components/layout/layout";
import { SimpleVideo } from '@/components/simple-video';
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
  Droplets, 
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
  Leaf
} from 'lucide-react';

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
  title: "Salt Lake Float Therapy",
  category: "Salt Lakes",
  basePrice: 65,
  pricePerPerson: 65,
  duration: "90 mins",
  maxGuests: 8,
  minAge: 12,
  difficulty: "Easy",
  summary: "Float effortlessly in mineral-rich salt lakes with therapeutic properties.",
  description: "Immerse yourself in the healing waters of Siwa's famous salt lakes. The high mineral content allows you to float effortlessly while absorbing beneficial salts and minerals through your skin. This natural therapy has been used for centuries to treat skin conditions and promote relaxation.",
  highlights: [
    "Float effortlessly in mineral-rich waters",
    "Therapeutic benefits for skin and joints",
    "Stunning desert lake scenery",
    "Ancient healing traditions",
    "Professional wellness guide",
    "Relaxation and meditation session"
  ],
  included: [
    "Professional wellness guide",
    "Floating session (60 minutes)",
    "Mineral water therapy",
    "Relaxation techniques instruction",
    "Fresh water rinse facilities",
    "Herbal tea after session"
  ],
  whatToBring: [
    "Swimwear",
    "Towel",
    "Sunscreen",
    "Hat and sunglasses",
    "Water bottle",
    "Comfortable clothing"
  ],
  bestTimes: [
    { time: "Early Morning", period: "6:00 AM - 8:00 AM", description: "Perfect for sunrise meditation and cooler temperatures" },
    { time: "Late Afternoon", period: "4:00 PM - 6:00 PM", description: "Ideal for sunset relaxation and golden hour photography" }
  ],
  healthBenefits: [
    "Improves circulation and reduces inflammation",
    "Relieves joint pain and muscle tension",
    "Enhances skin texture and appearance",
    "Promotes deep relaxation and stress relief",
    "Boosts mineral absorption through skin",
    "Supports natural detoxification process"
  ]
};

// Gallery images/videos
const galleryMedia = [
  { type: 'video', src: '/attached_assets/Salt Lake Float Therapy_1751926016176.mp4', title: 'Salt Lake Float Experience' },
  { type: 'image', src: '/attached_assets/Siwa Oracle Temple_1751926882739.jpg', title: 'Siwa Landscape' },
  { type: 'image', src: '/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp', title: 'Desert Oasis' }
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

export default function SaltLakeFloatTherapy() {
  const [selectedMedia, setSelectedMedia] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [guests, setGuests] = useState(1);
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingData, setBookingData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 1,
    message: ''
  });
  const { toast } = useToast();

  // Fetch current experience data from API
  const { data: apiExperience, isLoading: experienceLoading } = useQuery({
    queryKey: ['/api/experiences/salt-lake-float-therapy'],
    retry: false,
  });

  // Helper function to safely get experience data
  const getExperienceData = () => apiExperience || experienceData;

  // Calculate total price based on number of guests and API data
  const calculateTotalPrice = (numberOfGuests: number) => {
    const experience = getExperienceData();
    if (apiExperience) {
      return calculatePrice(apiExperience, numberOfGuests);
    }
    return numberOfGuests * experience.pricePerPerson;
  };

  const totalPrice = calculateTotalPrice(guests);

  const handleBooking = () => {
    if (!bookingData.name || !bookingData.email || !bookingData.date || !selectedTime) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const totalCost = calculateTotalPrice(bookingData.guests);
    
    // Simulate booking submission
    toast({
      title: "Booking Request Sent!",
      description: `We'll contact you within 24 hours to confirm your Salt Lake Float Therapy session for ${bookingData.guests} ${bookingData.guests === 1 ? 'traveler' : 'travelers'} (Total: $${totalCost}).`,
    });
    
    setBookingOpen(false);
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: 1,
      message: ''
    });
    setSelectedTime('');
    setGuests(1);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-white">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] sm:h-[70vh] overflow-hidden">
        <SimpleVideo
          src="/attached_assets/Salt Lake Float Therapy_1751926016176.mp4"
          fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
        <div className="absolute inset-0 bg-teal-600/20" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
          <div className="max-w-4xl mx-auto text-white">
            <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs sm:text-sm">
                <Droplets className="w-3 h-3 mr-1" />
                Salt Lakes
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs sm:text-sm">
                <Leaf className="w-3 h-3 mr-1" />
                Wellness
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">{experienceData.title}</h1>
            <p className="text-base sm:text-lg lg:text-xl text-white/90 mb-4 sm:mb-6 max-w-2xl">{experienceData.summary}</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-6 text-white/90 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{experienceData.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Max {experienceData.maxGuests} guests</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                <span>{experienceData.difficulty}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8 lg:space-y-12">
              
              {/* Gallery */}
              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Experience Gallery</h2>
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {galleryMedia.map((media, index) => (
                    <div key={index} className="relative rounded-xl overflow-hidden">
                      {media.type === 'video' ? (
                        <SimpleVideo
                          src={media.src}
                          fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
                          className="w-full h-48 sm:h-56 lg:h-64 object-cover"
                        />
                      ) : (
                        <img 
                          src={media.src} 
                          alt={media.title}
                          className="w-full h-48 sm:h-56 lg:h-64 object-cover"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience Details */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">About This Experience</h2>
                <p className="text-gray-600 text-lg leading-relaxed">{experienceData.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-teal-600" />
                        Experience Highlights
                      </h3>
                      <ul className="space-y-2">
                        {experienceData.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Heart className="w-5 h-5 text-teal-600" />
                        Health Benefits
                      </h3>
                      <ul className="space-y-2">
                        {experienceData.healthBenefits.slice(0, 4).map((benefit, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Best Times */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">Best Times to Experience</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {experienceData.bestTimes.map((timeSlot, index) => (
                    <Card key={index} className="border-l-4 border-l-teal-600">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-2">
                          {index === 0 ? <Sun className="w-5 h-5 text-orange-500" /> : <Moon className="w-5 h-5 text-purple-500" />}
                          <h3 className="font-semibold text-gray-900">{timeSlot.time}</h3>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{timeSlot.period}</p>
                        <p className="text-gray-600">{timeSlot.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* What's Included & What to Bring */}
              <Tabs defaultValue="included" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="included">What's Included</TabsTrigger>
                  <TabsTrigger value="bring">What to Bring</TabsTrigger>
                </TabsList>
                <TabsContent value="included" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {experienceData.included.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-teal-50 rounded-lg">
                        <Check className="w-5 h-5 text-teal-600 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="bring" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {experienceData.whatToBring.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                        <Info className="w-5 h-5 text-gray-600 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>

              {/* FAQ */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Is salt lake water safe for all skin types?</AccordionTrigger>
                    <AccordionContent>
                      Yes, the mineral-rich salt water is safe for most skin types and actually beneficial for many skin conditions. However, if you have sensitive skin or open wounds, please consult with our wellness guide before the session.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Do I need to know how to swim?</AccordionTrigger>
                    <AccordionContent>
                      No swimming skills are required! The high salt content makes you naturally buoyant, allowing you to float effortlessly. Our guide will be present throughout the session to ensure your safety and comfort.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>What should I expect during the session?</AccordionTrigger>
                    <AccordionContent>
                      Your session includes a brief orientation, 60 minutes of floating with guided relaxation techniques, and a fresh water rinse. You'll experience a unique sensation of weightlessness while absorbing beneficial minerals through your skin.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-4">
                    <AccordionTrigger>Can I bring my camera?</AccordionTrigger>
                    <AccordionContent>
                      Yes, but we recommend waterproof cases. Our guide can also take photos for you during the session. The scenery is stunning and perfect for memorable photos.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <Card className="lg:sticky lg:top-8 border-2 border-teal-100">
                <CardContent className="p-4 sm:p-6">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="text-2xl sm:text-3xl font-bold text-teal-600 mb-2">${getExperienceData().pricePerPerson}</div>
                    <div className="text-gray-600 text-sm sm:text-base">per person</div>
                    {guests > 1 && (
                      <div className="mt-2 p-3 bg-teal-50 rounded-lg">
                        <div className="text-lg font-semibold text-teal-800">
                          Total: ${totalPrice}
                        </div>
                        <div className="text-sm text-teal-600">
                          {guests} guests × ${getExperienceData().pricePerPerson}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    <div className="flex items-center justify-between py-2 sm:py-3 border-b">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600 text-sm sm:text-base">Duration</span>
                      </div>
                      <span className="font-medium text-sm sm:text-base">{experienceData.duration}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 sm:py-3 border-b">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600 text-sm sm:text-base">Max Guests</span>
                      </div>
                      <span className="font-medium text-sm sm:text-base">{experienceData.maxGuests}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 sm:py-3 border-b">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600 text-sm sm:text-base">Difficulty</span>
                      </div>
                      <span className="font-medium text-sm sm:text-base">{experienceData.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 sm:py-3">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-600 text-sm sm:text-base">Min Age</span>
                      </div>
                      <span className="font-medium text-sm sm:text-base">{experienceData.minAge}+</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Travelers
                    </label>
                    <div className="flex items-center justify-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        disabled={guests <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="font-medium px-4 py-2 bg-gray-50 rounded-lg min-w-[60px] text-center">
                        {guests} {guests === 1 ? 'guest' : 'guests'}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setGuests(Math.min(experienceData.maxGuests, guests + 1))}
                        disabled={guests >= experienceData.maxGuests}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <Button 
                    onClick={() => {
                      setBookingData({...bookingData, guests});
                      setBookingOpen(true);
                    }}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 sm:py-6 text-base sm:text-lg font-semibold"
                  >
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Book for ${totalPrice}
                  </Button>
                  
                  <div className="mt-3 sm:mt-4 text-center text-xs sm:text-sm text-gray-600 space-y-1">
                    <p>✓ Free cancellation up to 24 hours</p>
                    <p>✓ Confirmation within 2 hours</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Book Salt Lake Float Therapy</DialogTitle>
            <DialogDescription className="text-sm sm:text-base">
              Fill out the details below and we'll contact you to confirm your experience.
            </DialogDescription>
            <div className="bg-teal-50 p-3 sm:p-4 rounded-lg mt-3 sm:mt-4">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-teal-700">
                  ${calculateTotalPrice(bookingData.guests)}
                </div>
                <div className="text-xs sm:text-sm text-teal-600">
                  {bookingData.guests} {bookingData.guests === 1 ? 'traveler' : 'travelers'} × ${getExperienceData().pricePerPerson}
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
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={bookingData.email}
                  onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                  placeholder="Enter your email"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <Label htmlFor="date">Preferred Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Preferred Time *</Label>
                <div className="space-y-2 mt-2">
                  {experienceData.bestTimes.map((timeSlot, index) => (
                    <div key={index}>
                      <input
                        type="radio"
                        id={`time-${index}`}
                        name="time"
                        value={timeSlot.period}
                        checked={selectedTime === timeSlot.period}
                        onChange={(e) => {
                          setSelectedTime(e.target.value);
                          setBookingData({...bookingData, time: e.target.value});
                        }}
                        className="mr-2"
                      />
                      <label htmlFor={`time-${index}`} className="text-sm">
                        {timeSlot.time} ({timeSlot.period})
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label>Number of Travelers</Label>
                <div className="flex items-center gap-3 mt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newGuests = Math.max(1, bookingData.guests - 1);
                      setBookingData({...bookingData, guests: newGuests});
                    }}
                    disabled={bookingData.guests <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="font-medium px-4 py-2 bg-gray-50 rounded min-w-[80px] text-center">
                    {bookingData.guests} {bookingData.guests === 1 ? 'traveler' : 'travelers'}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newGuests = Math.min(experienceData.maxGuests, bookingData.guests + 1);
                      setBookingData({...bookingData, guests: newGuests});
                    }}
                    disabled={bookingData.guests >= experienceData.maxGuests}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Maximum {experienceData.maxGuests} travelers per booking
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
              <Button onClick={handleBooking} className="bg-teal-600 hover:bg-teal-700">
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