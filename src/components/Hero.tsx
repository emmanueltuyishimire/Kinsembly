import { ArrowDown } from "lucide-react";
import { PREVIEW_IMAGES } from "../config/siteConfig";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline, copy & CTAs — rendered first on mobile */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              KINSEMBLY · CARE WORKS BETTER TOGETHER
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.45rem)] font-medium leading-[1.08] tracking-tight text-[var(--color-navy)]">
              Family caregiving shouldn&apos;t fall on one person.
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-[var(--color-ink-secondary)] sm:text-lg">
              Practical workbooks and tools to make caregiving responsibilities
              visible, ask family members for meaningful help, and build a more
              manageable plan—even when others don&apos;t follow through.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#pricing"
                onClick={() =>
                  trackEvent("hero_cta_click", {
                    label: "Explore the Caregiver Kits",
                    destination: "#pricing",
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-7 py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0"
              >
                <span>Explore the Caregiver Kits</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                onClick={() =>
                  trackEvent("hero_cta_click", {
                    label: "See How They Work",
                    destination: "#how-it-works",
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3.5 text-base font-medium text-[var(--color-navy)] transition-colors duration-150 hover:border-[var(--color-navy)]/40 hover:bg-[var(--color-surface-cream)] whitespace-nowrap shrink-0"
              >
                See How They Work
              </a>
            </div>

            <p className="mt-5 text-sm text-[var(--color-ink-muted)]">
              Printable &amp; fillable PDF · Editable DOCX scripts · Use at your
              own pace.
            </p>
          </div>

          {/* Right column: Authentic lifestyle photo + subtle overlapping workbook preview */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-cream)] shadow-editorial">
              <SafeImage
                src={PREVIEW_IMAGES.heroLifestyle}
                alt="An adult daughter thoughtfully organizing family caregiving notes in a linen planner at a sunlit kitchen table"
                fallbackLabel="Caregiver organizing responsibilities at home"
                loading="eager"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>

            {/* Subtle overlapping product card linking smoothly to previews */}
            <a
              href="#preview"
              className="group mt-4 flex items-center gap-3.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 pr-4 shadow-editorial transition-transform duration-200 hover:-translate-y-0.5 sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-[270px]"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-[var(--color-surface-sage)]">
                <SafeImage
                  src={PREVIEW_IMAGES.tier1Bundle}
                  alt="Illustrative preview of the Caregiver Relief Starter Kit workbook and sample worksheet"
                  fallbackLabel="Starter Kit"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[var(--color-accent)]">
                  Illustrative preview
                </p>
                <p className="mt-0.5 text-sm font-semibold leading-snug text-[var(--color-navy)] group-hover:underline underline-offset-2">
                  Caregiver Relief Starter Kit
                </p>
                <p className="text-xs text-[var(--color-ink-muted)]">
                  PDF workbook · DOCX scripts
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
