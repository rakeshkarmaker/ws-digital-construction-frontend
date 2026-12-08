import type { Metadata } from "next";

import { CtaBanner } from "@/components/home/cta-banner";
import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/home/navbar";
import { PageBanner } from "@/components/home/page-banner";
import { ProcessSection } from "@/components/home/process-section";
import { FIVE_STEP_PROCESS } from "@/components/home/site-data";
import { ServiceShowcaseSection } from "@/components/services/service-showcase-section";

export const metadata: Metadata = {
  title: "Services | WS Digital Construction",
  description:
    "Digital construction solutions designed to capture, document, and organize every important detail of your jobsite.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow="Services"
          title="Services"
          description="Digital construction solutions designed to capture, document, and organize every important detail of your jobsite."
        />
        <ServiceShowcaseSection />
        <ProcessSection
          steps={FIVE_STEP_PROCESS}
          eyebrow="Process"
          title="Our Process"
          description="Every project moves through five structured stages from initial scope review to secure client delivery."
          variant="tinted"
          columns={5}
        />
        <CtaBanner
          title="Let's Document Your Construction Project."
          description="Share your project schedule and site requirements with our technical team."
        />
      </main>
      <Footer />
    </div>
  );
}
