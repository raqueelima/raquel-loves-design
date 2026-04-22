import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import WhyHireSection from "@/components/WhyHireSection";
import ProjectsSection from "@/components/ProjectsSection";
import DesignProcessSection from "@/components/DesignProcessSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <AboutSection />
      <WhyHireSection />
      <ProjectsSection />
      <DesignProcessSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
