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
  Compass,
  BookOpen,
  Eye
} from 'lucide-react';

// Import images
import heroImage from "@assets/hero-image_1758259048559.jpg";
import insideTempleImage from "@assets/inside-the-temple_1758259048560.png";
import templeAlexanderImage from "@assets/temple-alexander_1758259048561.jpg";
import viewFromTempleImage from "@assets/view-from-the-temple_1758259048561.png";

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
  title: "Oracle Temple Pilgrimage",
  category: "Culture & History",
  basePrice: 20,
  pricePerPerson: 20,
  duration: "1–1.5 hrs",
  maxGuests: 12,
  minAge: 8,
  difficulty: "Easy",
  summary: "Visit the legendary Temple of Amun, one of the most revered oracles in the ancient Mediterranean world where Alexander the Great sought divine status.",
  mainDescription: "Embark on a spiritual journey to Siwa's ancient Temple of the Oracle, one of Egypt's most mystical and historically significant landmarks. This pilgrimage follows sacred pathways once traveled by pharaohs, pilgrims, and even Alexander the Great—offering a powerful blend of history, spirituality, and desert beauty.",
  description: "Explore the magnificent Temple of the Oracle at Aghurmi, built during Egypt's 26th Dynasty (664-525 BCE) and dedicated to the god Amun—known to the Greeks as Zeus-Ammon. This ancient sanctuary was one of the most important spiritual destinations in the Mediterranean world, rivaling the Oracle of Delphi in Greece. In February 331 BCE, Alexander the Great undertook a legendary 300+ kilometer desert journey to reach this remote oasis, seeking confirmation from the Oracle that he was the divine son of Amun and a legitimate Pharaoh of Egypt. The Oracle's priests delivered a favorable message, declaring Alexander's divine status—though the exact words remain one of history's great mysteries. Our expert local guides will share fascinating stories about the famous visitors who came to consult the Oracle, including Persian kings and Greek generals. Walk through the ancient chambers of this remarkably preserved temple, view inscriptions dating back to the 4th century BCE, and experience the profound spiritual atmosphere that has drawn seekers of divine wisdom for millennia.",
  history: "The Temple of the Oracle dates back to the 26th Dynasty and was famous for its prophetic ceremonies. Its reputation spread across the ancient world, attracting rulers and seekers of divine guidance. Alexander the Great famously traveled across the Western Desert to consult the oracle, seeking validation of his divine rule.",
  highlights: [
    "Guided exploration of the Oracle Temple of Amun",
    "Insights into ancient rituals and the temple's prophetic legacy",
    "Walk through sacred chambers and historical ruins",
    "Learn the story of Alexander the Great's legendary visit",
    "Stunning desert landscapes surrounding the site",
    "Culturally immersive experience with local guidance"
  ],
  included: [
    "Guided tour",
    "Temple entrance",
    "Historical storytelling"
  ],
  whatToBring: [
    "Comfortable walking shoes",
    "Sun protection (hat, sunscreen)",
    "Water",
    "Light clothes suitable for warm weather",
    "Camera"
  ],
  bestTimes: [
    { time: "Best Time to Visit", period: "October to April", description: "Cooler temperatures ideal for exploring the temple ruins" }
  ],
  spiritualAspects: [
    "Ancient oracle traditions and prophecy practices",
    "Amun worship and Egyptian religious heritage",
    "Alexander the Great's quest for divine legitimacy",
    "Greek and Egyptian cultural fusion at Siwa",
    "Centuries of pilgrimage and spiritual seeking",
    "Historical significance as a Mediterranean oracle center"
  ]
};

// Gallery images
const galleryMedia = [
  { type: 'image', src: heroImage, title: 'Ancient Oracle Temple Ruins' },
  { type: 'image', src: insideTempleImage, title: 'Inside the Sacred Temple' },
  { type: 'image', src: templeAlexanderImage, title: 'Temple Complex Overview' },
  { type: 'image', src: viewFromTempleImage, title: 'View from Temple Grounds' }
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

export default function OracleTemplePilgrimage() {
  const [selectedMedia, setSelectedMedia] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [guests, setGuests] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: 'dawn-pilgrimage',
    guests: 1,
    message: ''
  });

  const { toast } = useToast();

  // Fetch experience data from API
  const { data: apiExperience, isLoading: experienceLoading } = useQuery({
    queryKey: ['/api/experiences/oracle-temple-pilgrimage'],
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
          totalPrice: calculateTotalPrice(bookingData.guests)
        }),
      });

      if (response.ok) {
        toast({
          title: "Pilgrimage Booking Sent!",
          description: "We'll contact you within 24 hours to confirm your Oracle Temple pilgrimage experience.",
        });
        setBookingOpen(false);
        
        // Reset form
        setBookingData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: 'dawn-pilgrimage',
          guests: 1,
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
                <BookOpen className="w-5 h-5 text-amber-400" />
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
                data-testid="button-book-pilgrimage"
              >
                Book Pilgrimage - ${calculateTotalPrice(guests)}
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
              <span className="text-white/80">Pilgrims:</span>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 rounded-full p-0 text-white hover:bg-white/20"
                  onClick={() => adjustGuests(false)}
                  disabled={guests <= 1}
                  data-testid="button-decrease-guests"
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
                  data-testid="button-increase-guests"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16" id="details">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Main Description Section */}
              <section>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  {experienceData.mainDescription}
                </p>
              </section>

              {/* History Section */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">History</h2>
                <div className="prose prose-lg text-gray-600 space-y-6">
                  <p className="text-lg text-gray-700">
                    {experienceData.history}
                  </p>
                  <p className="text-lg text-gray-700">
                    {experienceData.description}
                  </p>
                  <p className="text-lg text-gray-700">
                    The Oracle at Siwa was one of the most famed oracles in the entire Eastern Mediterranean, rivaling the Oracle of Delphi in Greece. For centuries, rulers, generals, and seekers traveled across desert and sea to consult with the priests of Amun. The Greeks equated Amun with Zeus and called him Zeus-Ammon. Famous visitors included Persian kings, Spartan generals, and Athenian commanders, all seeking divine guidance and legitimacy.
                  </p>
                  <p className="text-lg text-gray-700">
                    When Alexander the Great arrived in February 331 BCE after his conquest of Egypt, he sought not just political legitimacy but divine confirmation of his status as a pharaoh. The oracle's cryptic pronouncement—that he was the son of Amun and blessed with victory—became legend. Today, the Temple of the Oracle stands as one of the most remarkably preserved ancient sanctuaries, its inscriptions and chambers still bearing witness to millennia of spiritual seekers.
                  </p>
                </div>
              </section>

              {/* What to Expect / Highlights Section */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">What to Expect</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {experienceData.highlights.map((highlight, index) => (
                    <Card key={index} className="border-amber-200">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                          <p className="text-gray-700">{highlight}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Gallery Section */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Temple Gallery</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {galleryMedia.map((media, index) => (
                    <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                      <CardContent className="p-0">
                        <img 
                          src={media.src} 
                          alt={media.title}
                          className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                          onClick={() => setSelectedMedia(index)}
                        />
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900">{media.title}</h3>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Practical Information Section */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Practical Information</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">What to Bring</h3>
                    <ul className="space-y-2">
                      {experienceData.whatToBring.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Duration</h3>
                    <p className="text-lg text-gray-700 mb-6">Approximately {experienceData.duration}</p>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Best Time to Visit</h3>
                    <p className="text-gray-700">{experienceData.bestTimes[0].period}</p>
                    <p className="text-gray-600 text-sm mt-2">{experienceData.bestTimes[0].description}</p>
                  </div>
                </div>
              </section>

              {/* Spiritual & Cultural Significance */}
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Spiritual & Cultural Significance</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {experienceData.spiritualAspects.map((aspect, index) => (
                    <Card key={index} className="border-amber-200">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-3">
                          <Sparkles className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                          <p className="text-gray-700">{aspect}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column - Booking & Details */}
            <div className="space-y-8">
              {/* Quick Info */}
              <Card className="border-amber-200">
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-gray-900 mb-4">Pilgrimage Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="font-medium">Duration</p>
                        <p className="text-gray-600">{experienceData.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="font-medium">Group Size</p>
                        <p className="text-gray-600">Up to {experienceData.maxGuests} pilgrims</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="font-medium">Difficulty</p>
                        <p className="text-gray-600">{experienceData.difficulty}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="font-medium">Location</p>
                        <p className="text-gray-600">Oracle Temple, Siwa Oasis</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-gray-900 mb-4">What's Included</h3>
                  <ul className="space-y-2">
                    {experienceData.included.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Best Times */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-gray-900 mb-4">Best Times to Visit</h3>
                  <div className="space-y-4">
                    {experienceData.bestTimes.map((time, index) => (
                      <div key={index} className="border-l-4 border-amber-400 pl-4">
                        <p className="font-semibold text-gray-900">{time.time}</p>
                        <p className="text-sm text-amber-600 mb-1">{time.period}</p>
                        <p className="text-gray-600 text-sm">{time.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Book Your Oracle Temple Pilgrimage</DialogTitle>
              <DialogDescription>
                Join us for a spiritual journey to the ancient Oracle Temple of Amun.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={bookingData.name}
                    onChange={(e) => setBookingData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={bookingData.email}
                    onChange={(e) => setBookingData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="your@email.com"
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+1 (555) 123-4567"
                  data-testid="input-phone"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                    data-testid="input-date"
                  />
                </div>
                <div>
                  <Label htmlFor="time">Preferred Time</Label>
                  <select
                    id="time"
                    value={bookingData.time}
                    onChange={(e) => setBookingData(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    data-testid="select-time"
                  >
                    <option value="dawn-pilgrimage">Dawn Pilgrimage</option>
                    <option value="golden-hour">Golden Hour Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <Label htmlFor="message">Special Requests</Label>
                <Textarea
                  id="message"
                  value={bookingData.message}
                  onChange={(e) => setBookingData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Any special requirements or questions..."
                  rows={3}
                  data-testid="textarea-message"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-lg font-semibold">
                  Total: ${calculateTotalPrice(bookingData.guests)}
                </span>
                <span className="text-gray-600">
                  {bookingData.guests} {bookingData.guests === 1 ? 'pilgrim' : 'pilgrims'}
                </span>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setBookingOpen(false)}
                  className="flex-1"
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleBooking}
                  className="flex-1 bg-amber-600 hover:bg-amber-700"
                  disabled={!bookingData.name || !bookingData.email || !bookingData.date}
                  data-testid="button-confirm-booking"
                >
                  Confirm Booking
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}