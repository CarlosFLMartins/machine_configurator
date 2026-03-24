import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CabinetConfigurator from "@/components/CabinetConfigurator";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection
        subtitle="Patented Technology"
        title="Configure your desired Micro-store"
        description="Unlock the power of a new generation of 24/7 point-of-sale: frictionless, autonomous, and ready in days — not months."
      />
      <CabinetConfigurator />
      <Footer />
    </div>
  );
};

export default Index;
