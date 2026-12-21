import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import {
  FOUNDER_CONFIG,
  POLICY_PLACEHOLDERS,
  TIER_CHECKOUT_CONFIG,
  type PolicyKey,
  type TierId,
} from "./config/siteConfig";
import { trackEvent } from "./utils/analytics";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProblemSection } from "./components/ProblemSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { PricingSection } from "./components/PricingSection";
import { IncludedSection } from "./components/IncludedSection";
import {
  PreviewSection,
  WorkingSampleSheet,
  type WorkingSamplePreview,
} from "./components/PreviewSection";
import { EmailCaptureSection } from "./components/EmailCaptureSection";
import { TrustSection } from "./components/TrustSection";
import { FaqSection } from "./components/FaqSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import { FounderLinkedInLink, SocialLinks } from "./components/SocialLinks";
import { StickyMobileCta } from "./components/StickyMobileCta";
import { Modal } from "./components/Modal";

export default function App() {
  const [checkoutNoticeTier, setCheckoutNoticeTier] = useState<TierId | null>(
    null
  );
  const [activeSample, setActiveSample] = useState<WorkingSamplePreview | null>(
    null
  );
  const [activePolicyKey, setActivePolicyKey] = useState<PolicyKey | null>(null);

  useEffect(() => {
    trackEvent("landing_page_view", { destination: window.location.pathname });
  }, []);

  const openCheckoutNotice = (tier: TierId) => setCheckoutNoticeTier(tier);
  const activeCheckoutConfig = checkoutNoticeTier
    ? TIER_CHECKOUT_CONFIG[checkoutNoticeTier]
    : null;
  const activePolicy = activePolicyKey
    ? POLICY_PLACEHOLDERS[activePolicyKey]
    : null;

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <ProblemSection />
        <HowItWorksSection />
        <PricingSection
          onPlaceholderCheckout={openCheckoutNotice}
          onOpenRefund={() => setActivePolicyKey("refund")}
        />
        <IncludedSection />
        <PreviewSection onSelectSample={setActiveSample} />
        <EmailCaptureSection
          onOpenPrivacy={() => setActivePolicyKey("privacy")}
        />
        <TrustSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer onOpenPolicy={setActivePolicyKey} />
      <StickyMobileCta />

      {/* Polar Checkout Placeholder Notice Modal */}
      <Modal
        isOpen={Boolean(activeCheckoutConfig)}
        onClose={() => setCheckoutNoticeTier(null)}
        title="Checkout Not Yet Configured"
        subtitle={
          activeCheckoutConfig
            ? `Tier ${activeCheckoutConfig.tier} · ${activeCheckoutConfig.name} · ${activeCheckoutConfig.priceWithCurrency}`
            : undefined
        }
      >
        {activeCheckoutConfig ? (
          <>
            <div className="flex items-start gap-3 rounded-md border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-sm leading-relaxed text-[var(--color-warn-ink)]">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0"
                aria-hidden="true"
              />
              <p>
                This is a development placeholder for Tier{" "}
                {activeCheckoutConfig.tier}. No payment has been processed and
                no order has been placed.
              </p>
            </div>

            <div className="mt-5 space-y-3 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
              <p>
                Update the centralized checkout URL constant for this tier in{" "}
                <code className="rounded bg-[var(--color-surface-muted)] px-1.5 py-0.5 text-xs font-medium text-[var(--color-navy)]">
                  src/config/siteConfig.ts
                </code>
                :
              </p>
              <pre className="overflow-x-auto rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] p-3.5 text-xs text-[var(--color-navy)]">
                {`export const ${activeCheckoutConfig.constantName} = "${activeCheckoutConfig.url}";`}
              </pre>
              <p>
                Each product tier uses its own separate Polar checkout URL so
                buyers are always routed to the exact tier they selected. No
                payment details are collected on this website.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setCheckoutNoticeTier(null)}
                className="min-h-[44px] rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)] cursor-pointer"
              >
                Close Notice
              </button>
            </div>
          </>
        ) : null}
      </Modal>

      {/* Working Document Sample Lightbox Modal */}
      <Modal
        isOpen={Boolean(activeSample)}
        onClose={() => setActiveSample(null)}
        title={activeSample?.title ?? ""}
        subtitle={activeSample?.tag}
        maxWidthClass="max-w-2xl"
      >
        {activeSample ? (
          <div>
            <div className="overflow-hidden rounded-lg border border-[var(--color-border)]">
              <WorkingSampleSheet id={activeSample.id} enlarged />
            </div>
            <p className="mt-4 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
              {activeSample.caption}
            </p>
          </div>
        ) : null}
      </Modal>

      {/* Legal & Policy Placeholder Modal */}
      <Modal
        isOpen={Boolean(activePolicy)}
        onClose={() => setActivePolicyKey(null)}
        title={activePolicy?.title ?? ""}
        subtitle={activePolicy?.summary}
      >
        {activePolicy ? (
          <div className="space-y-5">
            {activePolicy.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="text-base font-semibold text-[var(--color-navy)]">
                  {section.heading}
                </h3>
                <p className="mt-1.5 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                  {section.body}
                </p>
              </div>
            ))}
            {activePolicy.key === "contact" ? (
              <div className="space-y-4 border-t border-[var(--color-border-subtle)] pt-4">
                <div>
                  <h3 className="text-base font-semibold text-[var(--color-navy)]">
                    Founder
                  </h3>
                  <p className="mt-1 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
                    Connect with the person behind Kinsembly on LinkedIn.
                  </p>
                  <FounderLinkedInLink
                    name={FOUNDER_CONFIG.name}
                    role={FOUNDER_CONFIG.role}
                    url={FOUNDER_CONFIG.linkedInUrl}
                    className="mt-2 min-h-[36px]"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[var(--color-navy)]">
                    Connect With Kinsembly
                  </h3>
                  <p className="mt-1 text-sm leading-[1.6] text-[var(--color-ink-secondary)]">
                    Follow Kinsembly on our official social media channels.
                  </p>
                  <SocialLinks showLabels className="mt-3" />
                </div>
              </div>
            ) : null}
            <div className="border-t border-[var(--color-border-subtle)] pt-4 text-xs text-[var(--color-ink-muted)]">
              Edit policy content in{" "}
              <code className="rounded bg-[var(--color-surface-muted)] px-1.5 py-0.5 text-[var(--color-navy)]">
                src/config/siteConfig.ts
              </code>{" "}
              before launching publicly.
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
