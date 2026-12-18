import type { Metadata } from "next";
import WhyGronxContent from "@/components/WhyGronxPage/WhyGronxContent";

export const metadata: Metadata = {
  title: "Why GRONX | GRONX Healthcare Business Development",
  description:
    "20+ years in Africa across 44 countries, 25–30 years Indian healthcare leadership, healthcare-only focus, and ethical by contract.",
};

export default function WhyGronxPage() {
  return <WhyGronxContent />;
}
