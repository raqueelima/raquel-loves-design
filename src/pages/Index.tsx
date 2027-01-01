import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsMarquee from "@/components/SkillsMarquee";
import ProjectsSection from "@/components/ProjectsSection";
import DesignProcessSection from "@/components/DesignProcessSection";
import WhyHireSection from "@/components/WhyHireSection";
import ContactSection from "@/components/ContactSection";
import BenefitsSection from "@/components/BenefitsSection";

const Index = () => {
  return (
    <main id="conteudo" className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <SkillsMarquee />
      <ProjectsSection />
      <WhyHireSection />
      <BenefitsSection />
      <DesignProcessSection />
      <ContactSection />
    </main>
  );
};

export default Index;
