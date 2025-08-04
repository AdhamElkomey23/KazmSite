import { useEffect, useRef } from "react";
import ExperienceCard from "./ExperienceCard";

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

interface MasonryGridProps {
  experiences: Experience[];
  onAddToCart: (experience: Experience) => void;
  onMapView: (coords: [number, number]) => void;
}

export default function MasonryGrid({ experiences, onAddToCart, onMapView }: MasonryGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple fade-in animation for cards
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.experience-card');
      cards.forEach((card, index) => {
        (card as HTMLElement).style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-fade-in');
      });
    }
  }, [experiences]);

  return (
    <div className="container mx-auto px-6 py-12">
      <div 
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {experiences.map((experience) => (
          <div 
            key={experience.id} 
            className="experience-card opacity-0"
            style={{ animationFillMode: 'forwards' }}
          >
            <ExperienceCard
              experience={experience}
              onAddToCart={onAddToCart}
              onMapView={onMapView}
            />
          </div>
        ))}
      </div>
      
      {experiences.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No experiences match your current filters.</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria or clearing filters.</p>
        </div>
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .animate-fade-in {
            animation: fadeInUp 0.6s ease-out forwards;
          }
        `
      }} />
    </div>
  );
}