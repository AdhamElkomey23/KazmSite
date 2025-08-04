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

export default function ExperiencesArchive() {
  const { filtered, setFilters, setSelectedSeason } = useExperienceFilter();
  const [cartItems, setCartItems] = useState<Experience[]>([]);

  const handleAddToCart = (experience: Experience) => {
    const isAlreadyInCart = cartItems.some(item => item.id === experience.id);
    if (!isAlreadyInCart) {
      setCartItems(prev => [...prev, experience]);
    }
  };

  const handleRemoveFromCart = (experienceId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== experienceId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleMapView = (coords: [number, number]) => {
    // For now, just scroll to top - can be expanded to show map drawer
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        <SplitHero />
        <FilterBar onFilterChange={setFilters} />
        <SeasonToggle onSeasonChange={setSelectedSeason} />
        
        <MasonryGrid
          experiences={filtered}
          onAddToCart={handleAddToCart}
          onMapView={handleMapView}
        />

        <CartBar
          cartItems={cartItems}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />
      </div>
    </Layout>
  );
}