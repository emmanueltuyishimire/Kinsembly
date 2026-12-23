import { useEffect } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { SafeImage } from "../components/SafeImage";
import { SeoHead } from "../components/SeoHead";
import { FounderLinkedInLink, SocialLinks } from "../components/SocialLinks";
import { BRAND_CONFIG, FOUNDER_CONFIG, PREVIEW_IMAGES } from "../config/siteConfig";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

export function AboutPage() {
  useEffect(() => {
    trackEvent("page_view", { destination: "/about" });
  }, []);

  return (
    <>
      <SeoHead
        title="About Kinsembly | Care Works Better Together"
        description="Learn about Kinsembly's mission to help adult children caring for aging parents make invisible caregiving workloads visible and build sustainable family plans."
        path="/about"
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)] uppercase">
                ABOUT KINSEMBLY · {BRAND_CONFIG.tagline}
              </p>
              <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
                Practical family caregiving tools built for the person carrying the load.
              </h1>
              <p className="mt-4 text-base leading-[1.7] text-[var(--color-ink-secondary)]">
                {BRAND_CONFIG.description}
              </p>
              <p className="mt-4 text-base leading-[1.7] text-[var(--color-ink-secondary)]">
                Caring for an aging parent often quietly
                settles onto one adult child—the sibling who lives closest,
                picks up the phone, tracks the paperwork, and absorbs every
                unassigned task. Kinsembly exists to give that caregiver clear
                language, structured worksheets, and free browser tools that do
                not require every relative to join an app first.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-cream)] shadow-editorial">
                <SafeImage
                  src={PREVIEW_IMAGES.lifestyleSiblings}
                  alt="Two adult siblings having a calm, respectful caregiving conversation over notebooks at a wooden dining table"
                  fallbackLabel="Family caregiving conversation"
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
              <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">
                What Kinsembly is—and is not
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[var(--color-ink-secondary)]">
                {[
                  "Independent, educational resources for adult children coordinating a parent's care with siblings and family.",
                  "Focused on making invisible care work visible, clarifying boundaries, and preparing specific requests.",
                  "Honest about limits: no workbook or calculator can force an unwilling sibling to contribute.",
                  "Not a medical provider, legal service, financial advisory firm, tax service, or elder-care management agency.",
                ].map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-editorial">
              <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">
                Founder &amp; Official Channels
              </h2>
              <p className="mt-3 text-sm leading-[1.68] text-[var(--color-ink-secondary)]">
                Kinsembly was created by {FOUNDER_CONFIG.name} to build calm,
                practical tools for
                adult children caring for aging parents.
              </p>
              <div className="mt-4">
                <FounderLinkedInLink
                  name={FOUNDER_CONFIG.name}
                  role={FOUNDER_CONFIG.role}
                  url={FOUNDER_CONFIG.linkedInUrl}
                />
              </div>
              <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                <p className="mb-2.5 text-xs font-semibold text-[var(--color-ink-muted)] uppercase">
                  Connect With Kinsembly
                </p>
                <SocialLinks showLabels />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/tools"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-accent-hover)]"
            >
              <span>Explore 15 Free Tools</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] hover:border-[var(--color-accent)]"
            >
              Contact Kinsembly
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
