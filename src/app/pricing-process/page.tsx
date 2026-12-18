import type { Metadata } from "next";
import PricingProcessContent from "@/components/PricingProcessPage/PricingProcessContent";

export const metadata: Metadata = {
  title: "Pricing & Process | GRONX Healthcare Business Development",
  description:
    "Clear process. Clear cost. No surprises. 5-stage engagement model, USD investment guide, and transparent payment terms.",
};

export default function PricingProcessPage() {
  return <PricingProcessContent />;
}
