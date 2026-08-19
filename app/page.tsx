import TypingHero from "@/components/TypingHero";
import AboutSection from "@/components/AboutSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import EcomnoxSection from "@/components/EcomnoxSection";
import OnlinePresenceSection from "@/components/OnlinePresenceSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div>
      <TypingHero />
      <AboutSection />
      <ExpertiseSection />
      <EcomnoxSection />
      <OnlinePresenceSection />
      <ContactSection />
    </div>
  );
}
