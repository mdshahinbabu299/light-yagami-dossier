import { HeroSection } from "@/components/sections/HeroSection";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { AbilitiesSection } from "@/components/sections/AbilitiesSection";
import { CasesSection } from "@/components/sections/CasesSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { NetworkSection } from "@/components/sections/NetworkSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8 lg:px-12">
      <HeroSection />
      <ProfileSection />
      <AbilitiesSection />
      <CasesSection />
      <TimelineSection />
      <NetworkSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
