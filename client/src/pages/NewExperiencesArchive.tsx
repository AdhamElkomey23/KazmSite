import { useState } from "react";
import { Search, Play, Star, Sparkles } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ExperienceCluster } from "@/components/archive/ExperienceCluster";
import { FloatingMapToggle } from "@/components/archive/FloatingMapToggle";
import { TestimonialCard } from "@/components/archive/TestimonialCard";
import { StickyNavBar } from "@/components/archive/StickyNavBar";
import Layout from "@/components/layout/layout";
import { Experience } from "@/types/experience";
import { useLocation } from "wouter";

export default function NewExperiencesArchive() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [, setLocation] = useLocation();
  
  // Fetch experiences from API
  const { data: experiencesData = [], isLoading } = useQuery<Experience[]>({
    queryKey: ['/api/experiences'],
    select: (data) => data || []
  });
  
  const experiences = experiencesData;
  
  // Filter experiences based on search and mood
  const filteredExperiences = experiences.filter(exp => {
    const matchesSearch = searchQuery === "" || 
      exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.mood.some(mood => mood.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesMood = selectedMoods.length === 0 || 
      selectedMoods.some(mood => exp.mood.includes(mood));
    
    return matchesSearch && matchesMood;
  });

  // Group by destination
  const northCoastExperiences = filteredExperiences.filter(exp => exp.destination === 'north-coast');
  const siwaExperiences = filteredExperiences.filter(exp => exp.destination === 'siwa-oasis');

  // Get mood tags for the animated cloud
  const allMoods = Array.from(new Set(experiences.flatMap(exp => exp.mood)));
  const popularMoods = allMoods.slice(0, 8);

  const handleExperienceClick = (experience: Experience) => {
    // Navigate to individual experience pages based on slug
    const experienceRoutes: Record<string, string> = {
      'sunset-sand-surfing': '/experience/sunset-sand-surfing',
      'cleopatra-spring-soak': '/experience/cleopatra-spring-soak', 
      'desert-breathwork-meditation': '/experience/desert-breathwork-meditation',
      'sleeping-under-stars': '/experience/sleeping-under-stars',
      'salt-lake-float-therapy': '/experience/salt-lake-float-therapy',
      'sunset-horseback-ride': '/experience/sunset-horseback-ride',
      'desert-stargazing-experience': '/experience/desert-stargazing-experience',
      'flamingo-watching-experience': '/experience/flamingo-watching-experience'
    };

    const route = experienceRoutes[experience.slug];
    if (route) {
      setLocation(route);
    } else {
      console.log('No dedicated page found for experience:', experience.slug);
    }
  };

  const handleMoodToggle = (mood: string) => {
    setSelectedMoods(prev => 
      prev.includes(mood) 
        ? prev.filter(m => m !== mood)
        : [...prev, mood]
    );
  };

  const totalSelectedPrice = selectedExperiences.reduce((sum, id) => {
    const experience = experiences.find(exp => exp.id === id);
    return sum + (experience?.price || 0);
  }, 0);

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Sticky Navigation */}
        <StickyNavBar
          selectedMoods={selectedMoods}
          onMoodToggle={handleMoodToggle}
          popularMoods={popularMoods}
          searchTerm={searchQuery}
          onSearchChange={setSearchQuery}
        />
        {/* Dynamic Hero Section */}
      <section className="relative min-h-[90vh] bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 overflow-hidden pt-20">
        {/* Background Video/Animation Area */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/60 z-10"></div>
          
          {/* Animated Background Elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 container mx-auto px-6 py-20 flex items-center min-h-[90vh]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            
            {/* Left Side - Content */}
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-8 h-8 text-cyan-400" />
                  <span className="text-cyan-300 font-medium text-lg">Destination Stories in Motion</span>
                </div>
                
                <h1 className="text-6xl md:text-7xl font-bold leading-tight font-serif">
                  All <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Experiences</span>
                </h1>
                
                <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                  Immerse yourself in luxury adventures across Egypt's most breathtaking destinations. From Mediterranean coastlines to ancient desert oases.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search experiences..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-4 w-full text-lg rounded-2xl border-0 bg-white/10 backdrop-blur-md text-white placeholder-white/60 focus:bg-white/20 transition-all duration-300 border border-white/20"
                />
              </div>

              {/* Experience Stats */}
              <div className="flex gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">{experiences.length}</div>
                  <div className="text-gray-400 text-sm">Unique Experiences</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">2</div>
                  <div className="text-gray-400 text-sm">Premium Destinations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-400">${Math.min(...experiences.map(e => e.price))}</div>
                  <div className="text-gray-400 text-sm">Starting Price</div>
                </div>
              </div>
            </div>

            {/* Right Side - Animated Tag Cloud */}
            <div className="relative">
              <div className="relative p-8">
                <h3 className="text-2xl font-semibold text-white mb-6 text-center">Discover by Mood</h3>
                
                {/* Animated Mood Tags */}
                <div className="grid grid-cols-2 gap-4">
                  {popularMoods.map((mood, index) => (
                    <button
                      key={mood}
                      onClick={() => handleMoodToggle(mood)}
                      className={`px-6 py-3 rounded-2xl backdrop-blur-md border transition-all duration-500 hover:scale-105 hover:-translate-y-1 ${
                        index % 3 === 0 
                          ? 'bg-blue-500/20 border-blue-400/50 text-blue-200 hover:bg-blue-500/30' 
                          : index % 3 === 1
                          ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200 hover:bg-cyan-500/30'
                          : 'bg-teal-500/20 border-teal-400/50 text-teal-200 hover:bg-teal-500/30'
                      }`}
                    >
                      <div className="flex items-center gap-2 justify-center">
                        <Star className="w-4 h-4" />
                        <span className="font-medium">{mood}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Central Play Button */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -mt-8">
                  <button className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Clusters */}
      <div className="relative">
        {/* North Coast Cluster */}
        {northCoastExperiences.length > 0 && (
          <div id="north-coast" className="relative bg-gradient-to-br from-blue-50 to-cyan-50">
            <ExperienceCluster
              destination="north-coast"
              experiences={northCoastExperiences}
              onExperienceClick={handleExperienceClick}
            />
            
            {/* Testimonial after first 6 North Coast experiences */}
            {northCoastExperiences.length > 6 && (
              <div className="container mx-auto px-6 py-8">
                <TestimonialCard
                  quote="The sunset yacht charter was absolutely magical. Watching the Egyptian coast transform in golden light while sipping wine on deck - it was pure luxury."
                  author="Sarah Mitchell"
                  location="London, UK"
                  rating={5}
                />
              </div>
            )}
          </div>
        )}

        {/* Wavy Divider Transition */}
        {northCoastExperiences.length > 0 && siwaExperiences.length > 0 && (
          <div className="relative h-24 bg-gradient-to-r from-blue-100 via-cyan-100 to-amber-100 overflow-hidden">
            <svg 
              className="absolute inset-0 w-full h-full" 
              viewBox="0 0 1200 120" 
              preserveAspectRatio="none"
            >
              <path 
                d="M0,60 C300,20 600,100 900,60 C1050,40 1150,80 1200,60 L1200,120 L0,120 Z" 
                fill="currentColor" 
                className="text-blue-100"
              />
              <path 
                d="M0,80 C300,40 600,120 900,80 C1050,60 1150,100 1200,80 L1200,120 L0,120 Z" 
                fill="currentColor" 
                className="text-amber-100 opacity-70"
              />
            </svg>
          </div>
        )}

        {/* Siwa Oasis Cluster */}
        {siwaExperiences.length > 0 && (
          <div id="siwa-oasis" className="pt-16 relative bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
            {/* Subtle texture overlay */}
            <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-amber-200 via-transparent to-orange-200 pointer-events-none"></div>
            
            <ExperienceCluster
              destination="siwa-oasis"
              experiences={siwaExperiences}
              onExperienceClick={handleExperienceClick}
            />
            
            {/* Testimonial after first 6 Siwa experiences */}
            {siwaExperiences.length > 6 && (
              <div className="container mx-auto px-6 py-8">
                <TestimonialCard
                  quote="This was the most healing experience I've had in Egypt. The salt lake soak changed me. The silence of the desert, the ancient springs - pure magic."
                  author="Michael Chen"
                  location="California, USA"
                  rating={5}
                />
              </div>
            )}
            
            {/* Journey Builder CTA */}
            <div className="container mx-auto px-6 py-16">
              <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 text-center text-white">
                <h3 className="text-3xl font-serif font-bold mb-4">Loved what you see?</h3>
                <p className="text-lg mb-6 opacity-90">Build your dream journey with Soléi's curated experiences</p>
                <button className="px-8 py-4 bg-white text-amber-600 rounded-full font-semibold hover:bg-gray-100 transition-colors text-lg">
                  Build My Itinerary →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Components */}
      <FloatingMapToggle 
        experiences={experiences}
        onExperienceSelect={handleExperienceClick}
      />

      {/* Sticky Journey Builder Bar */}
      {selectedExperiences.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 p-4 z-40">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="default" className="bg-blue-600">
                {selectedExperiences.length} Selected
              </Badge>
              <span className="font-semibold text-gray-900">Total: ${totalSelectedPrice}</span>
            </div>
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
              Build My Journey
            </button>
          </div>
        </div>
      )}
      </div>
    </Layout>
  );
}