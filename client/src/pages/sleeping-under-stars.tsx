import { useState } from "react";
import { Clock, Users, Star, MapPin, Calendar, Phone, Plus, Minus, Heart, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/layout/layout";
import { useToast } from "@/hooks/use-toast";

// Import images
import siwaDesertImg from "@assets/siwa-desert_1754736103389.jpg";
import sleepingUnderStarsImg from "@assets/sleeping-under-stars_1754736103401.jpg";
import tentsInSiwaImg from "@assets/tents-in-siwa-desert_1754736103402.png";

const experienceData = {
  title: "Sleeping Under the Stars",
  slug: "sleeping-under-stars",
  summary: "Experience the magic of the Siwa Oasis night sky in an intimate desert camping adventure",
  description: "Under the vast Siwa Oasis sky, sleeping beneath the stars is nothing short of magical. As the desert night embraces you, the air turns cool and still, carrying only the soft whisper of the wind through the dunes. Above, the Milky Way stretches like a river of diamonds, so vivid it feels close enough to touch.\n\nYou lie back—whether in the cozy warmth of a tent or simply under a blanket on the sand—and watch as constellations slowly drift across the horizon. The silence is profound, broken only by the crackle of a distant campfire or the rustle of palm fronds. A silver moon casts its gentle glow over the golden sands, painting everything in a dreamlike light.\n\nWith your partner by your side, every breath feels deeper, every moment more intimate. Time seems to pause as you trace shooting stars with your fingertips and share quiet conversations that belong only to the night. In Siwa, the desert doesn't just surround you—it holds you, creating a cocoon of peace and wonder where the stars tell stories, and love feels infinite.",
  location: "Siwa Oasis Desert",
  duration: "Overnight (6 PM - 8 AM)",
  maxGuests: 8,
  minAge: 12,
  difficulty: "Easy",
  category: "Adventure & Romance",
  highlights: [
    "Sleep under the clearest night sky in Egypt",
    "Witness the Milky Way in stunning detail",
    "Romantic campfire experience",
    "Traditional Bedouin-style desert camp",
    "Stargazing with expert astronomy guide",
    "Desert sunrise wake-up call"
  ],
  inclusions: [
    "Comfortable desert camping setup",
    "Traditional dinner and breakfast",
    "Professional astronomy guide",
    "Campfire and tea service",
    "Blankets and sleeping arrangements",
    "Round-trip desert transportation"
  ],
  pricing: {
    base: 150,
    tiers: [
      { guests: 2, price: 275 },
      { guests: 3, price: 390 },
      { guests: 4, price: 480 },
      { guests: 5, price: 600 },
      { guests: 6, price: 690 },
      { guests: 7, price: 770 },
      { guests: 8, price: 840 }
    ]
  }
};

const galleryImages = [
  {
    src: siwaDesertImg,
    title: "Milky Way Over Siwa Desert",
    description: "The stunning night sky reveals thousands of stars"
  },
  {
    src: sleepingUnderStarsImg,
    title: "Desert Night Camping",
    description: "Romantic moments under the moonlight"
  },
  {
    src: tentsInSiwaImg,
    title: "Traditional Desert Camp",
    description: "Comfortable tents with authentic desert atmosphere"
  }
];

export default function SleepingUnderStars() {
  const [guests, setGuests] = useState(2);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: 'evening',
    guests: 2,
    message: ''
  });
  const { toast } = useToast();

  const calculateTotalPrice = (guestCount: number) => {
    const tier = experienceData.pricing.tiers.find(t => t.guests === guestCount);
    return tier ? tier.price : experienceData.pricing.base * guestCount;
  };

  const adjustGuests = (increase: boolean) => {
    if (increase && guests < experienceData.maxGuests) {
      setGuests(guests + 1);
    } else if (!increase && guests > 1) {
      setGuests(guests - 1);
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: isWishlisted ? "Experience removed from your wishlist" : "Experience saved to your wishlist",
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: experienceData.title,
        text: experienceData.summary,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Experience link copied to clipboard",
      });
    }
  };

  const handleBooking = () => {
    if (!bookingData.name || !bookingData.email || !bookingData.date) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const totalCost = calculateTotalPrice(bookingData.guests);
    
    toast({
      title: "Booking Request Sent!",
      description: `We'll contact you within 24 hours to confirm your Sleeping Under the Stars experience for ${bookingData.guests} ${bookingData.guests === 1 ? 'guest' : 'guests'} (Total: $${totalCost}).`,
    });
    
    setBookingOpen(false);
    setBookingData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: 'evening',
      guests: 2,
      message: ''
    });
    setGuests(2);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${siwaDesertImg})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              <Star className="w-4 h-4 mr-2" />
              Stargazing
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              <MapPin className="w-4 h-4 mr-2" />
              Desert Camping
            </Badge>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white">
            {experienceData.title}
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed text-white">
            {experienceData.summary}
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm text-white">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400" />
              <span>{experienceData.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-400" />
              <span>Up to {experienceData.maxGuests} guests</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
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
              Book Experience - ${calculateTotalPrice(guests)}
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

          {/* Action Buttons */}
          <div className="mt-8 flex justify-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 rounded-full"
              onClick={handleWishlist}
            >
              <Heart className={`w-4 h-4 mr-2 ${isWishlisted ? 'fill-current text-red-400' : ''}`} />
              {isWishlisted ? 'Saved' : 'Save'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 rounded-full"
              onClick={handleShare}
            >
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </section>

      {/* Experience Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Desert Stargazing Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Immerse yourself in the breathtaking beauty of Siwa's night sky and desert camping experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <img 
                    src={image.src} 
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">{image.title}</h3>
                  <p className="text-gray-600">{image.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Details */}
      <section id="details" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card className="mb-8">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Experience</h2>
                  <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                    {experienceData.description.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4">{paragraph}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Experience Highlights */}
              <Card className="mb-8">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Experience Highlights</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {experienceData.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Star className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
                  <div className="space-y-3">
                    {experienceData.inclusions.map((inclusion, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{inclusion}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      ${calculateTotalPrice(guests)}
                    </div>
                    <p className="text-gray-600">for {guests} guest{guests !== 1 ? 's' : ''}</p>
                  </div>

                  {/* Guest Selector */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Guests
                    </label>
                    <div className="flex items-center justify-between">
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-10 w-10 rounded-full p-0"
                        onClick={() => adjustGuests(false)}
                        disabled={guests <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="text-xl font-semibold">{guests}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-10 w-10 rounded-full p-0"
                        onClick={() => adjustGuests(true)}
                        disabled={guests >= experienceData.maxGuests}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 text-lg rounded-lg"
                    onClick={() => setBookingOpen(true)}
                  >
                    Book Now
                  </Button>

                  <div className="mt-4 text-center">
                    <Button
                      variant="ghost"
                      className="text-amber-600 hover:text-amber-700"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call for Group Bookings
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Info */}
              <Card className="mt-6">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Quick Info</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{experienceData.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Group Size:</span>
                      <span className="font-medium">Up to {experienceData.maxGuests} guests</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Difficulty:</span>
                      <span className="font-medium">{experienceData.difficulty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Min Age:</span>
                      <span className="font-medium">{experienceData.minAge} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{experienceData.category}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Book Sleeping Under the Stars</DialogTitle>
            <DialogDescription>
              Fill out the details below and we'll contact you to confirm your magical stargazing experience.
            </DialogDescription>
            <div className="bg-amber-50 p-4 rounded-lg mt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-700">
                  ${calculateTotalPrice(bookingData.guests)}
                </div>
                <div className="text-sm text-amber-600">
                  {bookingData.guests} {bookingData.guests === 1 ? 'guest' : 'guests'} overnight experience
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
                <Label htmlFor="time">Experience Type</Label>
                <select
                  id="time"
                  value={bookingData.time}
                  onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="evening">Evening Setup (6 PM start)</option>
                  <option value="romantic">Romantic Package (5 PM start)</option>
                  <option value="private">Private Experience (Flexible)</option>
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
              <Label htmlFor="message">Special Requests or Dietary Requirements</Label>
              <Textarea
                id="message"
                value={bookingData.message}
                onChange={(e) => setBookingData({...bookingData, message: e.target.value})}
                placeholder="Any special requests, dietary requirements, or preferences we should know about?"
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
    </Layout>
  );
}