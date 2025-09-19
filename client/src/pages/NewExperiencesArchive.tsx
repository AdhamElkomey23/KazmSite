import { useState } from "react";
import Layout from "@/components/layout/layout";
import SplitHero from "@/components/archive/SplitHero";
import FilterBar from "@/components/archive/FilterBar";
import SeasonToggle from "@/components/archive/SeasonToggle";
import MasonryGrid from "@/components/archive/MasonryGrid";
import CartBar from "@/components/archive/CartBar";
import { useExperienceFilter } from "@/hooks/useExperienceFilter";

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
        />

        {/* Cart Bar */}
        <CartBar
          cartItems={cartItems}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />
      </div>
    </Layout>
  );
}