import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import BannerSection from "@/components/BannerSection";
import VisionMissionSection from "@/components/VisionMissionSection";
import ServicesSection from "@/components/ServicesSection";
import IncomeOpportunitiesSection from "@/components/IncomeOpportunitiesSection";
import PartnersSection from "@/components/PartnersSection";
import TeamSection from "@/components/TeamSection";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "WiFS - Wealth Icon Financial Solutions | Insurance Agency Nashik";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "WiFS (Wealth Icon Financial Solutions) - Nashik's trusted insurance advisory with 25+ years of experience. LIC, Star Health, Care Health partner. Book your free consultation today.");
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <BannerSection />
      <VisionMissionSection />
      <ServicesSection />
      <PartnersSection />
      <TeamSection />
      <ReviewsSection />
      <ContactSection />
      <IncomeOpportunitiesSection />
      <Footer />
    </div>
  );
};

export default Index;
