import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import OwnershipCard from "@/components/OwnershipCard";

export const metadata: Metadata = {
  title: "Contact Zeeshan | Get in Touch",
  description:
    "Direct contact details and official communication channels for Zeeshan Shabbir Hussain.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <ContactSection />
        <div className="pt-6">
          <OwnershipCard />
        </div>
      </div>
    </div>
  );
}
