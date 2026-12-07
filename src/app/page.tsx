import { Hero } from "@/components/sections/Hero";
import { MockupMarquee } from "@/components/sections/MockupMarquee";
import { TextureShowcase } from "@/components/sections/TextureShowcase";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { HelpTools } from "@/components/sections/HelpTools";
import { VisualizerPromo } from "@/components/sections/VisualizerPromo";
import { BlogSection } from "@/components/sections/BlogSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { Transformation } from "@/components/sections/Transformation";
import { TeamSection } from "@/components/sections/TeamSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MockupMarquee />
      <TextureShowcase />
      <CalculatorSection />
      <VisualizerPromo />
      <HelpTools />
      <WhyUs />
      <CredentialsSection />
      <Transformation />
      <TeamSection />
      <ProcessSection />
      <ReviewsSection />
      <FaqSection />
      <BlogSection />
      <ContactSection />
    </>
  );
}
