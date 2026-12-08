import { CtaBanner } from "@/components/home/cta-banner";
import { Footer } from "@/components/home/footer";
import { HeroSection } from "@/components/home/hero-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { IntroSection } from "@/components/home/intro-section";
import { Navbar } from "@/components/home/navbar";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <IntroSection />
        <ServicesSection />
        <ProcessSection />
        <WhyChooseSection />
        <IndustriesSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
