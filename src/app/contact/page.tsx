import type { Metadata } from "next";
import ContactSection from "@/components/ContactPage/ContactSection/ContactSection";

export const metadata: Metadata = {
  title: "Contact | GRONX Healthcare Business Development",
  description:
    "Connect with Hukkim Bazith U, Managing Director at GRONX, to schedule a Business Health Diagnostic or consultation.",
};

export default function ContactPage() {
  return <ContactSection />;
}
