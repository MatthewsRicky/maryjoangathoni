import Hero from "@/components/sections/home/Hero";
import Introduction from "@/components/sections/home/Introduction";
import ServicesPreview from "@/components/sections/home/ServicesPreview";
import FeaturedPortfolio from "@/components/sections/home/FeaturedPortfolio";
import FounderPreview from "@/components/sections/home/FounderPreview";
import Testimonials from "@/components/sections/home/Testimonials";
import ConsultationCTA from "@/components/sections/home/ConsultationCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <ServicesPreview />
      <FeaturedPortfolio />
      <FounderPreview />
      <Testimonials />
      <ConsultationCTA />
    </>
  );
}
