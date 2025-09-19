import { useState } from "react";
import Layout from "@/components/layout/layout";
import SplitHero from "@/components/archive/SplitHero";
import FilterBar from "@/components/archive/FilterBar";
import SeasonToggle from "@/components/archive/SeasonToggle";
import MasonryGrid from "@/components/archive/MasonryGrid";
import CartBar from "@/components/archive/CartBar";
import { useExperienceFilter } from "@/hooks/useExperienceFilter";
import { Anchor, Umbrella, Zap, UtensilsCrossed, Sparkles, Music, Star, Clock } from "lucide-react";
import { SimpleVideo } from "@/components/simple-video";

interface Experience {
  id: string;
  title: string;
  destination: string;
  category: string;
  mood: string[];
  price: number;
  img: string;
  video?: string;
  type: string;
  summary: string;
  description: string;
  duration: string;
  bestMonths: string[];
  coords: [number, number];
  slug: string;
}

export default function NewExperiencesArchive() {
  const [cartItems, setCartItems] = useState<Experience[]>([]);
  const [mapCoords, setMapCoords] = useState<[number, number] | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingExperience, setBookingExperience] = useState<Experience | null>(null);

  const {
    filtered,
    filters,
    setFilters,
    selectedSeason,
    setSelectedSeason,
    isLoading
  } = useExperienceFilter();

  const handleAddToCart = (experience: Experience) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.id === experience.id);
      if (exists) {
        return prev.filter(item => item.id !== experience.id);
      }
      return [...prev, experience];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleMapView = (coords: [number, number]) => {
    setMapCoords(coords);
    // You could open a map modal here
  };

  const handleExperienceClick = (experience: Experience) => {
    if (experience.destination === 'north-coast') {
      setSelectedExperience(experience);
    }
    // For Siwa experiences, let the Link component handle navigation
  };

  const handleBookNow = (experience: Experience) => {
    setBookingExperience(experience);
    setShowBookingModal(true);
    setSelectedExperience(null); // Close the details modal
  };

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  const handleSeasonChange = (month: string | null) => {
    setSelectedSeason(month);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-lg text-gray-600">Loading experiences...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <SplitHero />

        {/* Filter Bar */}
        <FilterBar onFilterChange={handleFilterChange} />

        {/* Season Toggle */}
        <SeasonToggle onSeasonChange={handleSeasonChange} />

        {/* Masonry Grid */}
        <MasonryGrid 
          experiences={filtered}
          onAddToCart={handleAddToCart}
          onMapView={handleMapView}
          onExperienceClick={handleExperienceClick}
        />

        {/* Cart Bar */}
        <CartBar
          cartItems={cartItems}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />
      </div>

      {/* Experience Detail Modal */}
      {selectedExperience && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50" onClick={() => setSelectedExperience(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Mobile-friendly header with close button */}
            <div className="sticky top-0 z-10 bg-white rounded-t-xl border-b border-gray-200 px-4 py-3 flex items-center justify-between sm:hidden">
              <h2 className="text-lg font-serif font-bold text-solei-navy">Experience Details</h2>
              <button 
                onClick={() => setSelectedExperience(null)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 w-8 h-8 rounded-full flex items-center justify-center"
              >
                ×
              </button>
            </div>
            
            <div className="relative">
              {selectedExperience.type === 'video' ? (
                <SimpleVideo
                  src={selectedExperience.img}
                  fallbackImage="/attached_assets/Hotel-Beach.jpeg (1)_1751327157755.webp"
                  className="w-full h-48 sm:h-64 object-cover"
                />
              ) : (
                <img src={selectedExperience.img} alt={selectedExperience.title} className="w-full h-48 sm:h-64 object-cover" />
              )}
              
              {/* Desktop close button */}
              <button 
                onClick={() => setSelectedExperience(null)}
                className="hidden sm:flex absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 w-8 h-8 rounded-full items-center justify-center"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-3 mb-4">
                {(() => {
                  const IconComponent = getExperienceIcon(selectedExperience.category);
                  return <IconComponent className="w-6 h-6 text-solei-teal mt-1 flex-shrink-0" />;
                })()}
                <div className="flex-1">
                  <h3 className="text-2xl font-serif font-bold text-solei-navy mb-2">{selectedExperience.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 bg-solei-teal/10 text-solei-teal px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {(() => {
                        const IconComponent = getExperienceIcon(selectedExperience.category);
                        return <IconComponent className="w-3 h-3" />;
                      })()}
                      {selectedExperience.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                <span>Duration: {selectedExperience.duration}</span>
                <span>•</span>
                <span className="font-semibold text-solei-coral">${selectedExperience.price} per person</span>
              </div>
              <p className="text-gray-600 mb-6">{selectedExperience.description}</p>
              <button 
                onClick={() => handleBookNow(selectedExperience)}
                className="w-full flex items-center justify-center gap-2 bg-solei-coral text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors duration-200"
              >
                <Star className="w-4 h-4" />
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      <ExperienceBookingModal 
        experience={bookingExperience} 
        isOpen={showBookingModal} 
        onClose={() => {
          setShowBookingModal(false);
          setBookingExperience(null);
        }} 
      />
    </Layout>
  );
}

// Helper function to get icon for experience category
function getExperienceIcon(category: string) {
  switch (category) {
    case 'water-sports':
      return Anchor;
    case 'relaxation':
      return Umbrella;
    case 'adventure':
      return Zap;
    case 'dining':
      return UtensilsCrossed;
    case 'wellness':
      return Sparkles;
    case 'nightlife':
      return Music;
    default:
      return Star;
  }
}

// Experience Booking Modal Component
function ExperienceBookingModal({ experience, isOpen, onClose }: { experience: any, isOpen: boolean, onClose: () => void }) {
  const [bookingStep, setBookingStep] = useState(1);
  
  // Extract numeric price from string format like "$200 per person"
  const getNumericPrice = (priceString: string) => {
    if (!priceString) return 0;
    const match = priceString.match(/\$(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };

  const basePrice = getNumericPrice(experience?.price || '');

  const [bookingData, setBookingData] = useState({
    date: '',
    guests: '2',
    time: '',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
    totalPrice: basePrice * 2
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBookingData(prev => {
      const updated = { ...prev, [name]: value };
      
      // Update price based on guests
      if (name === 'guests') {
        const guestCount = parseInt(value);
        updated.totalPrice = basePrice * guestCount;
      }
      
      return updated;
    });
  };

  const handleNextStep = () => {
    if (bookingStep < 3) setBookingStep(bookingStep + 1);
  };

  const handlePrevStep = () => {
    if (bookingStep > 1) setBookingStep(bookingStep - 1);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', bookingData);
    // Handle booking submission here
    alert('Booking submitted successfully! We will contact you within 24 hours to confirm your experience.');
    onClose();
    setBookingStep(1);
  };

  if (!isOpen || !experience) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-md w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Modal header */}
        <div className="sticky top-0 z-10 bg-white rounded-t-xl border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <h2 className="text-lg font-serif font-bold text-solei-navy">Book Experience</h2>
          <button 
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-600 w-8 h-8 rounded-full flex items-center justify-center"
          >
            ×
          </button>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-serif font-bold text-solei-navy mb-4">{experience.title}</h3>
          
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            {/* Step 1: Date & Guests */}
            {bookingStep === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                  <input
                    type="date"
                    name="date"
                    value={bookingData.date}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solei-teal focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests</label>
                  <select
                    name="guests"
                    value={bookingData.guests}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solei-teal focus:border-transparent"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                  <select
                    name="time"
                    value={bookingData.time}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solei-teal focus:border-transparent"
                    required
                  >
                    <option value="">Select time</option>
                    <option value="morning">Morning (9:00 AM)</option>
                    <option value="afternoon">Afternoon (2:00 PM)</option>
                    <option value="evening">Evening (6:00 PM)</option>
                  </select>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Price:</span>
                    <span className="text-lg font-bold text-solei-coral">${bookingData.totalPrice}</span>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full bg-solei-coral text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors"
                >
                  Continue
                </button>
              </>
            )}
            
            {/* Step 2: Contact Info */}
            {bookingStep === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={bookingData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solei-teal focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solei-teal focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={bookingData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solei-teal focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests (Optional)</label>
                  <textarea
                    name="specialRequests"
                    value={bookingData.specialRequests}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solei-teal focus:border-transparent"
                    placeholder="Any special requirements or preferences..."
                  />
                </div>
                
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex-1 bg-solei-coral text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors"
                  >
                    Review
                  </button>
                </div>
              </>
            )}
            
            {/* Step 3: Confirmation */}
            {bookingStep === 3 && (
              <>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <h4 className="font-semibold text-gray-900">Booking Summary</h4>
                  <p><span className="font-medium">Experience:</span> {experience.title}</p>
                  <p><span className="font-medium">Date:</span> {bookingData.date}</p>
                  <p><span className="font-medium">Time:</span> {bookingData.time}</p>
                  <p><span className="font-medium">Guests:</span> {bookingData.guests}</p>
                  <p><span className="font-medium">Name:</span> {bookingData.name}</p>
                  <p><span className="font-medium">Email:</span> {bookingData.email}</p>
                  <p><span className="font-medium">Phone:</span> {bookingData.phone}</p>
                  {bookingData.specialRequests && (
                    <p><span className="font-medium">Special Requests:</span> {bookingData.specialRequests}</p>
                  )}
                  <div className="border-t pt-2 mt-2">
                    <p className="text-lg font-bold text-solei-coral">Total: ${bookingData.totalPrice}</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-solei-coral text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition-colors"
                  >
                    Confirm Booking
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}