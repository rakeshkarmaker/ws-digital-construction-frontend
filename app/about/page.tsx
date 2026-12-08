import type { Metadata } from "next";

import { AboutStorySection } from "@/components/about/about-story-section";
import { ExpertiseSection } from "@/components/about/expertise-section";
import { MissionVisionSection } from "@/components/about/mission-vision-section";
import { CtaBanner } from "@/components/home/cta-banner";
import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/home/navbar";
import { PageBanner } from "@/components/home/page-banner";

export const metadata: Metadata = {
  title: "About Us | WS Digital Construction",
  description:
    "Bringing construction environments into the digital world through 3D scanning and intelligent documentation.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow="WS Digital Construction"
          title="About WS Digital"
          description="Bringing construction environments into the digital world through 3D scanning and intelligent documentation."
        />
        <AboutStorySection />
        <MissionVisionSection />
        <ExpertiseSection />
        <CtaBanner
          title="Let's Document Your Construction Project."
          description="Share your project schedule and site requirements with our technical team."
        />
      </main>
      <Footer />
    </div>
  );
}
