import type { Metadata } from "next";
import EnterAfricaContent from "@/components/EnterAfricaPage/EnterAfricaContent";

export const metadata: Metadata = {
  title: "Enter Africa | GRONX Healthcare Business Development",
  description:
    "Entering Africa? Start with a plan, not a shipment. 8-step healthcare market entry roadmap, regulatory mapping, and distributor vetting.",
};

export default function EnterAfricaPage() {
  return <EnterAfricaContent />;
}
