import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ScreenConfigurator from "@/components/ScreenConfigurator";
import Footer from "@/components/Footer";

const ScreenPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection
        subtitle="Patented Technology"
        title="Adapt your Branding in the Screen"
        description="Unlock the power of a new generation of 24/7 point-of-sale: frictionless, autonomous, and ready in days — not months."
      />
      <ScreenConfigurator />
      <Footer />
    </div>
  );
};

export default ScreenPage;
