import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsMarquee from "@/components/SkillsMarquee";
import ProjectsSection from "@/components/ProjectsSection";
import DesignProcessSection from "@/components/DesignProcessSection";
import WhyHireSection from "@/components/WhyHireSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsMarquee />
      <ProjectsSection />
      <DesignProcessSection />
      <WhyHireSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
