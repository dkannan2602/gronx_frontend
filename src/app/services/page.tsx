import type { Metadata } from "next";
import ServicesDetail from "@/components/ServicePage/ServicesDetail/ServicesDetail";
import AdditionalSupport from "@/components/ServicePage/AdditionalSupport/AdditionalSupport";

export const metadata: Metadata = {
  title: "Services | GRONX Healthcare Business Development",
  description:
    "Six ways we help you grow: Business Health Diagnostic, Sales Team Building, Local Digital Marketing, Leadership Workshops, Brand and Portfolio, and Growth Retainer.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesDetail />
      <AdditionalSupport />
    </>
  );
}
