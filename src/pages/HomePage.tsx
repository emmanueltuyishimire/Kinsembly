import { useEffect } from "react";
import { BRAND_CONFIG, type TierId } from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";
import { FeaturedBlogSection } from "../components/FeaturedBlogSection";
import { FeaturedToolsSection } from "../components/FeaturedToolsSection";
import { FinalCtaSection } from "../components/FinalCtaSection";
import { Hero } from "../components/Hero";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { HowKinsemblyHelpsSection } from "../components/HowKinsemblyHelpsSection";
import { PricingSection } from "../components/PricingSection";
import { ProblemSection } from "../components/ProblemSection";
import { SeoHead } from "../components/SeoHead";

interface HomePageProps {
  onPlaceholderCheckout: (tier: TierId) => void;
}

export function HomePage({ onPlaceholderCheckout }: HomePageProps) {
  useEffect(() => {
    trackEvent("landing_page_view", { destination: "/" });
  }, []);

  return (
    <>
      <SeoHead
        title="Kinsembly | Family Caregiving Tools and Resources"
        description="Practical caregiving tools, planners and family coordination resources to help families share responsibilities and make caring for aging parents more sustainable."
        path="/"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: BRAND_CONFIG.name,
          description: BRAND_CONFIG.description,
        }}
      />
      {/* Exact Homepage Section Order per Specification */}
      <Hero />
      <ProblemSection />
      <HowKinsemblyHelpsSection />
      <FeaturedToolsSection />
      <HowItWorksSection />
      <PricingSection onPlaceholderCheckout={onPlaceholderCheckout} />
      <FeaturedBlogSection />
      <FinalCtaSection />
    </>
  );
}
