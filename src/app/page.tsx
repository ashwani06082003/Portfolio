import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { TechnicalExpertiseSection } from "@/components/TechnicalExpertiseSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ResearchEducationSection } from "@/components/ResearchEducationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <TechnicalExpertiseSection />
        <ExperienceSection />
        <ResearchEducationSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
