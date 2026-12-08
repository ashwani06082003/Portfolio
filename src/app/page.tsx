import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { InteractiveTechBackdrop } from "@/components/InteractiveTechBackdrop";
import { PageIntroCurtain } from "@/components/PageIntroCurtain";
import { StudioCursor } from "@/components/StudioCursor";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { KineticMarquee } from "@/components/KineticMarquee";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { AboutSection } from "@/components/AboutSection";
import { TechStackSection } from "@/components/TechStackSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ResearchEducationSection } from "@/components/ResearchEducationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <InteractiveTechBackdrop />
      <PageIntroCurtain />
      <StudioCursor />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <KineticMarquee />
        <SelectedWorkSection />
        <AboutSection />
        <TechStackSection />
        <CapabilitiesSection />
        <ExperienceSection />
        <ResearchEducationSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
