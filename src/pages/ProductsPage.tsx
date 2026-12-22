import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { IncludedSection } from "../components/IncludedSection";
import { Modal } from "../components/Modal";
import {
  PreviewSection,
  WorkingSampleSheet,
  type WorkingSamplePreview,
} from "../components/PreviewSection";
import { PricingSection } from "../components/PricingSection";
import { SeoHead } from "../components/SeoHead";
import { TrustSection } from "../components/TrustSection";
import type { TierId } from "../config/siteConfig";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

interface ProductsPageProps {
  onPlaceholderCheckout: (tier: TierId) => void;
}

export function ProductsPage({ onPlaceholderCheckout }: ProductsPageProps) {
  const [activeSample, setActiveSample] = useState<WorkingSamplePreview | null>(
    null
  );

  useEffect(() => {
    trackEvent("page_view", { destination: "/products" });
  }, []);

  return (
    <>
      <SeoHead
        title="Kinsembly Caregiving Kits & Planners | Products"
        description="Explore Kinsembly digital workbooks, communication scripts, and family caregiving planning systems. Transparent status on Tier 1 deliverables and planned Tiers 2 and 3."
        path="/products"
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Products" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              KINSEMBLY DIGITAL PRODUCTS
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
              Practical workbooks and scripts built for real family caregiving.
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
              Whether you need a structured way to map your load and prepare
              calm requests on your own, or want to follow our upcoming
              multi-sibling systems, every tier is scoped honestly with clear
              file formats and development status.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/tools"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-sage)]"
              >
                <span>Try Free Interactive Tools First</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex min-h-[42px] items-center rounded-md px-3 py-2 text-sm font-medium text-[var(--color-ink-secondary)] underline underline-offset-4 hover:text-[var(--color-navy)]"
              >
                Read Product FAQs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PricingSection onPlaceholderCheckout={onPlaceholderCheckout} />
      <IncludedSection />
      <PreviewSection onSelectSample={setActiveSample} />
      <TrustSection />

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
    </>
  );
}
