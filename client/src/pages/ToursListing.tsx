import { useState, useRef } from "react";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout/layout";
import toursData from "@/data/tours.json";

interface Tour {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  highlights: string[];
  duration: string;
  priceFrom: number;
  currency: string;
  category: string;
  location: string;
  image: string;
  size: "small" | "medium" | "large";
}

export default function ToursListing() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement }>({});
  
  const [enquiryForm, setEnquiryForm] = useState({
    tour: "",
    date: "",
    adults: "2",
    children: "0",
    name: "",
    email: "",
    phone: "",
    notes: ""
  });

  const tours: Tour[] = toursData as Tour[];

  // No body scroll manipulation needed - Dialog handles this automatically

  const filters = [
    { id: "all", label: "All" },
    { id: "Culture", label: "Culture" },
    { id: "Desert", label: "Desert" },
    { id: "Wellness", label: "Wellness" },
    { id: "Adventure", label: "Adventure" }
  ];

  const filteredTours = tours.filter(tour => {
    const matchesSearch = searchTerm === "" || 
      tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tour.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = activeFilter === "all" || tour.category === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  const formatPrice = (price: number, currency: string) => {
    return `${currency}${price.toFixed(2)}`;
  };

  const openModal = (tour: Tour) => {
    setSelectedTour(tour);
    setIsModalOpen(true);
    setShowEnquiryForm(false);
    setEnquiryForm({
      tour: tour.title,
      date: "",
      adults: "2",
      children: "0",
      name: "",
      email: "",
      phone: "",
      notes: ""
    });
    // Dialog component handles body scroll automatically
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTour(null);
    setShowEnquiryForm(false);
    // Dialog component handles body scroll restoration automatically
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Enquiry Sent!",
      description: `Thank you for your interest in "${enquiryForm.tour}". We'll be in touch soon.`,
    });
    setShowEnquiryForm(false);
    setEnquiryForm({
      tour: "",
      date: "",
      adults: "2",
      children: "0",
      name: "",
      email: "",
      phone: "",
      notes: ""
    });
  };

  const TileMedia = ({ tour }: { tour: Tour }) => {
    if (tour.image.endsWith('.mp4') || tour.image.endsWith('.mov')) {
      return (
        <video
          ref={(el) => {
            if (el) videoRefs.current[tour.id.toString()] = el;
          }}
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-700 ease-out group-hover:scale-110"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={tour.image} type={tour.image.endsWith('.mp4') ? "video/mp4" : "video/quicktime"} />
        </video>
      );
    }
    
    return (
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center scale-105 transition-transform duration-700 ease-out group-hover:scale-110"
        style={{ backgroundImage: `url(${tour.image})` }}
      />
    );
  };

  return (
    <Layout>
      <div className="min-h-screen" style={{ 
        background: 'linear-gradient(180deg, #fff, #F7F5F2)',
        fontFamily: "'Poppins', system-ui, -apple-system, sans-serif"
      }}>
        <div className="max-w-7xl mx-auto px-5 pt-24 pb-20">
          {/* Header */}
          <header className="mb-6 space-y-4">
            {/* Title Row */}
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <div 
                className="w-9 h-9 rounded-xl flex-shrink-0"
                style={{ 
                  background: '#DC834E',
                  boxShadow: 'inset 0 0 0 6px #fff'
                }}
              />
              <div className="font-bold text-lg sm:text-xl tracking-wide text-center sm:text-left" style={{ color: '#202F59' }}>
                Soléi • Hand‑crafted Tours
              </div>
            </div>
            
            {/* Search and Filters Row */}
            <div className="flex flex-col sm:flex-row gap-3 items-center">
              {/* Search */}
              <div className="relative flex items-center w-full sm:w-auto">
                <Search className="absolute left-3 w-4 h-4 opacity-60" />
                <Input
                  type="search"
                  placeholder="Search tours, cities, themes…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full sm:w-60 rounded-full border-gray-200 focus:border-orange-400 focus:ring-orange-400/20"
                  data-testid="search-tours"
                />
              </div>
              
              {/* Filter Chips */}
              <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
                {filters.map((filter) => (
                  <Button
                    key={filter.id}
                    variant="outline"
                    size="sm"
                    className={`rounded-full px-3 py-2 text-xs sm:text-sm transition-all duration-200 ${
                      activeFilter === filter.id
                        ? 'bg-orange-500 text-white border-transparent shadow-lg shadow-orange-500/25'
                        : 'bg-white border-gray-200 text-gray-700 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/15'
                    }`}
                    onClick={() => setActiveFilter(filter.id)}
                    data-testid={`filter-${filter.id}`}
                  >
                    {filter.label}
                  </Button>
                ))}
              </div>
            </div>
          </header>

          {/* Tours Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 mt-4">
            {filteredTours.map((tour) => (
              <button
                key={tour.id}
                onClick={() => openModal(tour)}
                className={`group relative overflow-hidden cursor-pointer outline-none border-0 text-left block ${
                  // Mobile: all tours span full width, SM: 2 columns, LG+: original layout
                  tour.size === 'small' ? 'col-span-1 sm:col-span-1 lg:col-span-4' :
                  tour.size === 'medium' ? 'col-span-1 sm:col-span-2 lg:col-span-6' :
                  tour.size === 'large' ? 'col-span-1 sm:col-span-2 lg:col-span-12' :
                  'col-span-1 sm:col-span-1 lg:col-span-6'
                } ${
                  tour.size === 'small' ? 'min-h-48 sm:min-h-56 lg:min-h-64' :
                  tour.size === 'medium' ? 'min-h-52 sm:min-h-64 lg:min-h-80' :
                  tour.size === 'large' ? 'min-h-56 sm:min-h-72 lg:min-h-96' :
                  'min-h-52 sm:min-h-64 lg:min-h-80'
                }`}
                style={{ 
                  borderRadius: '24px',
                  background: 'linear-gradient(135deg, rgba(0,0,0,0.15), rgba(0,0,0,0.25))',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                }}
                data-testid={`tour-card-${tour.id}`}
              >
                <TileMedia tour={tour} />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                  <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                    <Badge variant="secondary" className="bg-white/90 text-gray-800 text-xs px-2 py-1">
                      {tour.category}
                    </Badge>
                    <Badge variant="secondary" className="bg-white/90 text-gray-800 text-xs px-2 py-1">
                      {tour.location}
                    </Badge>
                  </div>
                </div>
                
                {/* Content */}
                <div className="absolute left-3 right-3 bottom-3 sm:left-4 sm:right-4 sm:bottom-4 lg:left-6 lg:right-6 lg:bottom-6 z-10 text-white">
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight mb-1 text-shadow-lg">
                    {tour.title}
                  </h3>
                  {tour.subtitle && (
                    <h4 className="text-xs sm:text-sm md:text-base lg:text-lg opacity-90 mb-2 text-shadow-lg">
                      {tour.subtitle}
                    </h4>
                  )}
                  <div className="flex flex-col sm:flex-row gap-1 sm:gap-3 opacity-90 text-xs sm:text-sm">
                    <span>{tour.duration}</span>
                    <span>From {formatPrice(tour.priceFrom, tour.currency)}</span>
                  </div>
                </div>
              </button>
            ))}
          </section>

          <div className="mt-6 text-xs text-gray-500 text-center">
            Click any tour to see a quick pop‑up with price and a short description. Send an enquiry in seconds—no separate pages.
          </div>
        </div>

        {/* Portal-based Modal using shadcn Dialog */}
        <Dialog open={isModalOpen} onOpenChange={(open) => !open && closeModal()}>
          <DialogContent className="max-w-7xl w-[95vw] max-h-[90vh] p-0 overflow-y-auto">
            {/* Explicit Close Button */}
            <DialogClose asChild>
              <Button
                className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-white/95 border-2 border-gray-300 hover:bg-gray-100 hover:border-gray-400 p-0 shadow-lg transition-all duration-200"
                aria-label="Close"
                data-testid="button-close-modal"
              >
                <X className="w-5 h-5 text-gray-700" />
              </Button>
            </DialogClose>
            <div className="h-full lg:grid lg:grid-cols-5 flex flex-col">
              {/* Media */}
              <div className="h-56 sm:h-64 lg:h-auto flex-shrink-0 overflow-hidden lg:col-span-3 relative">
                {selectedTour && (
                  (selectedTour.image.endsWith('.mp4') || selectedTour.image.endsWith('.mov')) ? (
                    <video
                      className="w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                    >
                      <source src={selectedTour.image} type={selectedTour.image.endsWith('.mp4') ? "video/mp4" : "video/quicktime"} />
                    </video>
                  ) : (
                    <div 
                      className="w-full h-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${selectedTour.image})` }}
                    />
                  )
                )}
              </div>
              
              {/* Right Pane Wrapper */}
              <div className="lg:col-span-2 flex flex-col flex-1 min-h-0">
                {selectedTour && (
                  <>
                    {/* Modal Header */}
                    <DialogHeader className="p-4 sm:p-6 pb-2">
                      <div className="text-orange-500 text-xs font-bold tracking-wider uppercase mb-1.5">
                        Tailor‑Made Egypt
                      </div>
                      <DialogTitle className="text-2xl md:text-3xl font-bold mb-1.5 leading-tight text-left">
                        {selectedTour.title}
                      </DialogTitle>
                      {selectedTour.subtitle && (
                        <h3 className="text-lg font-medium text-gray-700 mb-2 text-left">
                          {selectedTour.subtitle}
                        </h3>
                      )}
                    </DialogHeader>
                    
                    {/* Scrollable Content */}
                    <ScrollArea type="always" className="flex-1 min-h-0">
                      <div className="px-4 sm:px-6 pb-4 space-y-4">
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                          {selectedTour.description}
                        </p>

                        {/* Highlights */}
                        {selectedTour.highlights && selectedTour.highlights.length > 0 && (
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold text-gray-800 mb-2">Experience Highlights:</h4>
                            <ul className="space-y-1">
                              {selectedTour.highlights.map((highlight, index) => (
                                <li key={index} className="text-xs text-gray-600 flex items-start">
                                  <span className="text-orange-500 mr-2">•</span>
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-3.5">
                          <div className="bg-gray-50 rounded-xl p-2 text-center text-xs">
                            {selectedTour.duration}
                          </div>
                          <div className="bg-gray-50 rounded-xl p-2 text-center text-xs">
                            {selectedTour.category}
                          </div>
                          <div className="bg-gray-50 rounded-xl p-2 text-center text-xs">
                            {selectedTour.location}
                          </div>
                        </div>
                        
                        <div className="font-bold text-lg sm:text-xl mb-1 text-slate-800">
                          From {formatPrice(selectedTour.priceFrom, selectedTour.currency)} per person
                        </div>
                        <div className="text-xs text-gray-500 mb-3.5">
                          All experiences are private and fully customisable. Ask for upgrades or family options.
                        </div>
                        
                        {/* Enquiry Form */}
                        {showEnquiryForm && (
                          <div className="border-t border-dashed border-gray-200 pt-4 mt-2 bg-gray-50 rounded-lg p-4 mb-4">
                            <form onSubmit={handleEnquirySubmit} className="space-y-3">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                  <Label htmlFor="tour" className="text-xs text-gray-600 mb-1.5 block">Tour</Label>
                                  <Input 
                                    id="tour"
                                    value={enquiryForm.tour}
                                    readOnly
                                    className="text-sm bg-gray-50"
                                    data-testid="enquiry-tour"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="date" className="text-xs text-gray-600 mb-1.5 block">Date</Label>
                                  <Input 
                                    id="date"
                                    type="date"
                                    value={enquiryForm.date}
                                    onChange={(e) => setEnquiryForm({...enquiryForm, date: e.target.value})}
                                    className="text-sm"
                                    data-testid="enquiry-date"
                                  />
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                  <Label htmlFor="adults" className="text-xs text-gray-600 mb-1.5 block">Adults</Label>
                                  <select 
                                    id="adults"
                                    value={enquiryForm.adults}
                                    onChange={(e) => setEnquiryForm({...enquiryForm, adults: e.target.value})}
                                    className="w-full p-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20"
                                    data-testid="enquiry-adults"
                                  >
                                    {[1,2,3,4,5,6,7,8,9,10].map(n => (
                                      <option key={n} value={n}>{n}</option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <Label htmlFor="children" className="text-xs text-gray-600 mb-1.5 block">Children</Label>
                                  <select 
                                    id="children"
                                    value={enquiryForm.children}
                                    onChange={(e) => setEnquiryForm({...enquiryForm, children: e.target.value})}
                                    className="w-full p-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20"
                                    data-testid="enquiry-children"
                                  >
                                    {[0,1,2,3,4,5,6].map(n => (
                                      <option key={n} value={n}>{n}</option>
                                    ))}
                                  </select>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div>
                                  <Label htmlFor="name" className="text-xs text-gray-600 mb-1.5 block">Your Name</Label>
                                  <Input 
                                    id="name"
                                    value={enquiryForm.name}
                                    onChange={(e) => setEnquiryForm({...enquiryForm, name: e.target.value})}
                                    placeholder="Full name"
                                    required
                                    className="text-sm"
                                    data-testid="enquiry-name"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="email" className="text-xs text-gray-600 mb-1.5 block">Email</Label>
                                  <Input 
                                    id="email"
                                    type="email"
                                    value={enquiryForm.email}
                                    onChange={(e) => setEnquiryForm({...enquiryForm, email: e.target.value})}
                                    placeholder="you@example.com"
                                    required
                                    className="text-sm"
                                    data-testid="enquiry-email"
                                  />
                                </div>
                              </div>
                              
                              <div>
                                <Label htmlFor="phone" className="text-xs text-gray-600 mb-1.5 block">Phone (optional)</Label>
                                <Input 
                                  id="phone"
                                  value={enquiryForm.phone}
                                  onChange={(e) => setEnquiryForm({...enquiryForm, phone: e.target.value})}
                                  placeholder="+1 555 123 4567"
                                  className="text-sm"
                                  data-testid="enquiry-phone"
                                />
                              </div>
                              
                              <div>
                                <Label htmlFor="notes" className="text-xs text-gray-600 mb-1.5 block">Notes (optional)</Label>
                                <textarea 
                                  id="notes"
                                  value={enquiryForm.notes}
                                  onChange={(e) => setEnquiryForm({...enquiryForm, notes: e.target.value})}
                                  placeholder="Tell us about special interests, hotel class, dietary needs..."
                                  rows={3}
                                  className="w-full p-3 border border-gray-200 rounded-xl text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 resize-none"
                                  data-testid="enquiry-notes"
                                />
                              </div>
                              
                              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                <Button 
                                  type="button"
                                  variant="outline"
                                  onClick={() => setShowEnquiryForm(false)}
                                  className="flex-1 rounded-xl"
                                  data-testid="enquiry-cancel"
                                >
                                  Cancel
                                </Button>
                                <Button 
                                  type="submit"
                                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white rounded-xl"
                                  data-testid="enquiry-submit"
                                >
                                  Send Enquiry
                                </Button>
                              </div>
                            </form>
                          </div>
                        )}
                      </div>
                      <ScrollBar orientation="vertical" />
                    </ScrollArea>
                    
                    {/* CTA Section - Always Visible at Bottom */}
                    <div className="flex-shrink-0 border-t bg-white p-4">
                      <Button 
                        className="bg-orange-500 hover:bg-orange-600 text-white px-3.5 py-2.5 rounded-xl text-sm font-medium shadow-lg shadow-orange-500/25 w-full"
                        onClick={() => setShowEnquiryForm(!showEnquiryForm)}
                        data-testid="send-enquiry-btn"
                      >
                        {showEnquiryForm ? 'Hide Form' : 'Send Enquiry'}
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}