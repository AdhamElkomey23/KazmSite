import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { DestinationsOverview } from "@/components/destinations-overview";
import { NorthCoastSection } from "@/components/north-coast-section";
import { SiwaSection } from "@/components/siwa-section";
import { ExperiencesSection } from "@/components/experiences-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="bg-solei-cream text-gray-800 font-sans">
      <Navigation />
      <HeroSection />
      <DestinationsOverview />
      <NorthCoastSection />
      <SiwaSection />
      <ExperiencesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
