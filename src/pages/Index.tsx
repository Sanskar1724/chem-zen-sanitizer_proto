import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OverviewSection from "@/components/OverviewSection";
import MaterialsSection from "@/components/MaterialsSection";
import ProcessSection from "@/components/ProcessSection";
import StepsSection from "@/components/StepsSection";
import ResultsSection from "@/components/ResultsSection";
import ApplicationsSection from "@/components/ApplicationsSection";
import SafetySection from "@/components/SafetySection";
import FooterSection from "@/components/FooterSection";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <OverviewSection />
      <MaterialsSection />
      <ProcessSection />
      <StepsSection />
      <ResultsSection />
      <ApplicationsSection />
      <SafetySection />
      <FooterSection />
    </div>
  );
}
