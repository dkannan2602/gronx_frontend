import type { Metadata } from "next";
import AboutHero from "@/components/AboutPage/AboutHero/AboutHero";
import PeopleAndProcess from "@/components/AboutPage/PeopleAndProcess/PeopleAndProcess";

export const metadata: Metadata = {
  title: "About Us | GRONX Healthcare Business Development",
  description:
    "Founder-led pharma & healthcare business development backed by senior associates with 15–20 years of hands-on experience.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <PeopleAndProcess />
    </>
  );
}
