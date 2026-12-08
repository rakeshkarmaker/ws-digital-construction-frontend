import type { Metadata } from "next";

import { ContactSection } from "@/components/contact/contact-section";
import { FaqSection } from "@/components/contact/faq-section";
import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/home/navbar";
import { PageBanner } from "@/components/home/page-banner";

export const metadata: Metadata = {
  title: "Contact | WS Digital Construction",
  description:
    "Have a construction project that needs professional 3D scanning or digital documentation? Get in touch with our team.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow="Project Consultation"
          title="Let's Talk About Your Project"
          description="Have a construction project that needs professional 3D scanning or digital documentation? Get in touch with our team."
        />
        <ContactSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
