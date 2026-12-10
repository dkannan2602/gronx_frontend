import HeroSection from "@/components/HomePage/HeroSection/Herosection";
import AboutPreview from "@/components/HomePage/AboutPreview/AboutPreview";
import ServicesPreview from "@/components/HomePage/ServicesPreview/ServicesPreview";
import ProcessPreview from "@/components/HomePage/ProcessPreview/ProcessPreview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <ProcessPreview />
    </>
  );
}
