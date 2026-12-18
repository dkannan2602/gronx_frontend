import type { Metadata } from "next";
import GrowAfricaContent from "@/components/GrowAfricaPage/GrowAfricaContent";

export const metadata: Metadata = {
  title: "Grow in Africa | GRONX Healthcare Business Development",
  description:
    "Good distributors are held back by the same few problems. We fix them with sales team building, brand positioning, and route-to-market systems.",
};

export default function GrowAfricaPage() {
  return <GrowAfricaContent />;
}
