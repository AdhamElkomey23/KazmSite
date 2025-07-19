import Layout from "@/components/layout/layout";
import { HeroSection } from "@/components/hero-section";
import { DestinationsOverview } from "@/components/destinations-overview";
import { NorthCoastSection } from "@/components/north-coast-section";
import { SiwaSection } from "@/components/siwa-section";
import { ExperiencesSection } from "@/components/experiences-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <Layout>
      <div className="bg-solei-cream text-gray-800 font-sans">
        <HeroSection />
        <DestinationsOverview />
        <NorthCoastSection />
        <SiwaSection />
        <ExperiencesSection />
        <ContactSection />
      </div>
    </Layout>
  );
}
