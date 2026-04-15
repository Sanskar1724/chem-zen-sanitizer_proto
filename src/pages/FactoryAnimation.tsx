import Navbar from "@/components/Navbar";
import FactoryHero from "@/components/factory/FactoryHero";
import FactoryProcess from "@/components/factory/FactoryProcess";
import FactorySafety from "@/components/factory/FactorySafety";
import FactoryTechnology from "@/components/factory/FactoryTechnology";
import FooterSection from "@/components/FooterSection";

export default function FactoryAnimation() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FactoryHero />
      <FactoryProcess />
      <FactorySafety />
      <FactoryTechnology />
      <FooterSection />
    </div>
  );
}
