import { ArrowRight } from "lucide-react";
import { PREVIEW_IMAGES } from "../config/siteConfig";
import { Link } from "../router/Router";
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
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
              FOR ADULT CHILDREN CARING FOR AGING PARENTS
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.1rem,3.9vw,3.35rem)] font-medium leading-[1.09] tracking-tight text-[var(--color-navy)]">
              Caring for your aging parent shouldn&apos;t mean carrying
              everything alone.
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-[var(--color-ink-secondary)] sm:text-lg">
              When siblings don&apos;t share the responsibility, one person
              often ends up managing the appointments, errands, calls, paperwork
              and countless everyday tasks. Kinsembly helps you make that
              workload visible, ask for meaningful support and create a more
              manageable family care plan.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/tools"
                onClick={() =>
                  trackEvent("hero_cta_click", {
                    label: "Explore Free Tools",
                    destination: "/tools",
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[var(--color-accent)] px-7 py-3.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0"
              >
                <span>Explore Free Tools</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/resources"
                onClick={() =>
                  trackEvent("hero_cta_click", {
                    label: "Explore Caregiving Resources",
                    destination: "/resources",
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3.5 text-base font-medium text-[var(--color-navy)] transition-colors duration-150 hover:border-[var(--color-navy)]/40 hover:bg-[var(--color-surface-cream)] whitespace-nowrap shrink-0"
              >
                Explore Caregiving Resources
              </Link>
            </div>

            <p className="mt-5 text-sm text-[var(--color-ink-muted)]">
              15 free interactive tools · Practical guides · Printable &amp;
              fillable workbooks.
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

            {/* Subtle overlapping product card linking smoothly to products */}
            <Link
              to="/products/caregiver-relief-starter-kit"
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
                  Tier 1 Workbook &amp; Scripts
                </p>
                <p className="mt-0.5 text-sm font-semibold leading-snug text-[var(--color-navy)] group-hover:underline underline-offset-2">
                  Caregiver Relief Starter Kit
                </p>
                <p className="text-xs text-[var(--color-ink-muted)]">
                  PDF workbook · DOCX scripts
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
