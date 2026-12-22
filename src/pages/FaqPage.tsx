import { useEffect } from "react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FaqSection } from "../components/FaqSection";
import { FinalCtaSection } from "../components/FinalCtaSection";
import { SeoHead } from "../components/SeoHead";
import { FAQ_ITEMS } from "../data/landingContent";
import { trackEvent } from "../utils/analytics";

export function FaqPage() {
  useEffect(() => {
    trackEvent("page_view", { destination: "/faq" });
  }, []);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions | Kinsembly"
        description="Answers to common questions about sharing family caregiving responsibilities, sibling refusal, product formats, Polar delivery, and educational scope."
        path="/faq"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }}
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
            Questions &amp; honest answers
          </h1>
          <p className="mt-3 max-w-[60ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
            Clear details on how Kinsembly&apos;s free tools and workbooks work,
            what to do if siblings refuse to help, and current Polar checkout
            setup status.
          </p>
        </div>
      </section>

      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
