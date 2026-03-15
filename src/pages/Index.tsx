import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import ExperienceSection from "@/components/ExperienceSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BookingSection from "@/components/BookingSection";
import AboutSection from "@/components/AboutSection";
import CtaSection from "@/components/CtaSection";
import LocationSection from "@/components/LocationSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ExperienceSection />
      <GallerySection />
      <TestimonialsSection />
      <AboutSection />
      <BookingSection />
{/*       <CtaSection />
 */}      <LocationSection />
      <FooterSection />
    </div>
  );
};

export default Index;
