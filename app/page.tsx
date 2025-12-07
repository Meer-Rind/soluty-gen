import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SocialProof from "@/components/SocialProof";
import ProductOverview from "@/components/ProductOverview";
import UseCases from "@/components/UseCases";
import FeaturedAgents from "@/components/FeaturedAgents";
import TemplateLibrary from "@/components/TemplateLibrary";
import PlatformSteps from "@/components/PlatformSteps";
import WhySolutyGen from "@/components/WhySolutyGen";
import Integrations from "@/components/Integrations";
import BlogSection from "@/components/BlogSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <SocialProof />
      <ProductOverview />
      <UseCases />
      <FeaturedAgents />
      <TemplateLibrary />
      <PlatformSteps />
      <WhySolutyGen />
      <Integrations />
      <BlogSection />
      <FinalCTA />
      <Footer />
    </div>
  );
  
}
