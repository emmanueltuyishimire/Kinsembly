import { useEffect } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Clock, FileText, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CheckoutButton } from "../components/CheckoutButton";
import { SafeImage } from "../components/SafeImage";
import { SeoHead } from "../components/SeoHead";
import { isTierCheckoutConfigured, type TierId } from "../config/siteConfig";
import {
  DELIVERABLE_FORMATS,
  FAQ_ITEMS,
  INCLUDED_GROUPS,
  PRICING_TIERS,
  TIER_STORIES,
  WHO_IT_IS_FOR,
  WHO_IT_IS_NOT_FOR,
} from "../data/landingContent";
import { TOOLS_REGISTRY } from "../data/toolsRegistry";
import { Link } from "../router/Router";
import { trackEvent } from "../utils/analytics";

interface ProductDetailPageProps {
  slug: string;
  onPlaceholderCheckout: (tier: TierId) => void;
}

export function ProductDetailPage({
  slug,
  onPlaceholderCheckout,
}: ProductDetailPageProps) {
  const tier = PRICING_TIERS.find((item) => item.slug === slug);

  useEffect(() => {
    trackEvent("page_view", { destination: `/products/${slug}` });
  }, [slug]);

  if (!tier) {
    return (
      <>
        <SeoHead
          title="Product Not Found | Kinsembly"
          description="The requested Kinsembly product could not be found."
          path={`/products/${slug}`}
          noIndex
        />
        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-medium text-[var(--color-navy)]">
          Product not found
        </h1>
        <p className="mt-3 text-base text-[var(--color-ink-secondary)]">
          We could not find a Kinsembly product matching that link.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Products</span>
        </Link>
      </section>
      </>
    );
  }

  const checkoutConfigured = isTierCheckoutConfigured(tier.id);
  const relevantTools = TOOLS_REGISTRY.filter((t) => t.recommendedTierId === tier.id).slice(0, 3);
  const productFaqs = FAQ_ITEMS.slice(0, 6);

  return (
    <>
      <SeoHead
        title={`${tier.name} (${tier.tierLabel}) | Kinsembly`}
        description={`${tier.description} ${tier.availabilityLabel}.`}
        path={`/products/${tier.slug}`}
        noIndex={!tier.isAvailableConcept}
      />

      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Products", to: "/products" },
              { label: tier.name },
            ]}
          />

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Image Preview */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-cream)] shadow-editorial">
                <SafeImage
                  src={tier.bundleImage}
                  alt={tier.bundleAlt}
                  fallbackLabel={`${tier.name} — Illustrative mockup`}
                  loading="eager"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
                Illustrative studio mockup · {tier.bundleContentsNote}
              </p>
            </div>

            {/* Core Info & Action */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[var(--color-accent-soft)] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--color-accent)] uppercase">
                  {tier.tierLabel} · {tier.coreOutcome}
                </span>
                <span
                  className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                    tier.isAvailableConcept
                      ? "bg-[var(--color-surface-sage)] text-[var(--color-accent)]"
                      : "border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] text-[var(--color-warn-ink)]"
                  }`}
                >
                  {tier.availabilityLabel}
                </span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2rem,3.4vw,2.8rem)] font-medium leading-[1.12] tracking-tight text-[var(--color-navy)]">
                {tier.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-[var(--color-ink-muted)]">
                {tier.seoSubtitle} · Best for: {tier.intendedCustomer}
              </p>

              <div className="mt-5 flex items-baseline gap-2 border-y border-[var(--color-border-subtle)] py-4">
                <span className="font-display text-4xl font-medium text-[var(--color-navy)] tabular-nums">
                  {tier.price}
                </span>
                <span className="text-sm font-medium text-[var(--color-ink-muted)]">
                  {tier.currencyNote} · One-time digital purchase
                </span>
              </div>

              <p className="mt-5 text-base leading-[1.7] text-[var(--color-ink-secondary)]">
                {tier.description}
              </p>

              {/* Status & Purchase Handling */}
              <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-editorial">
                {tier.isAvailableConcept ? (
                  <>
                    <CheckoutButton
                      tier={tier.id}
                      label={tier.ctaLabel}
                      onPlaceholderClick={onPlaceholderCheckout}
                      variant="primary"
                      className="w-full sm:w-auto"
                    />
                    {!checkoutConfigured ? (
                      <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-3.5 text-xs leading-relaxed text-[var(--color-warn-ink)]">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <p>Checkout isn&apos;t open yet, so no payment can be taken.</p>
                      </div>
                    ) : null}
                    <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      {tier.footnote}
                    </p>
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 rounded-md border border-[var(--color-warn-border)] bg-[var(--color-warn-bg)] p-4 text-sm leading-relaxed text-[var(--color-warn-ink)]">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">
                          In development — not yet available for purchase
                        </p>
                        <p className="mt-1 text-xs leading-relaxed">
                          The files and downloadable templates for {tier.tierLabel} are
                          still being developed. Purchase buttons will appear
                          once the files are complete.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <Link
                        to="/tools"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                      >
                        <span>Use Free Interactive Tools Now</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/products/caregiver-relief-starter-kit"
                        className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2.5 text-sm font-semibold text-[var(--color-navy)] hover:border-[var(--color-accent)]"
                      >
                        View Tier 1 Starter Kit
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <dl className="mt-8 space-y-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5">
                {[
                  { label: "The situation", text: TIER_STORIES[tier.id].situation },
                  { label: "What it is meant to change", text: TIER_STORIES[tier.id].change },
                  { label: "Start somewhere else if", text: TIER_STORIES[tier.id].notYet },
                ].map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs font-semibold text-[var(--color-accent)]">{row.label}</dt>
                    <dd className="mt-1 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                      {row.text}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Key Highlights */}
              <div className="mt-8">
                <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                  {tier.highlightsHeading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {tier.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                        aria-hidden="true"
                      />
                      <span className="leading-[1.55] text-[var(--color-ink-secondary)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Files / Scope */}
      {tier.id === 1 ? (
        <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">
              Planned formats and 16 workbook components
            </h2>
            <div className="mt-6 grid gap-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-cream)]/55 p-6 md:grid-cols-2">
              {DELIVERABLE_FORMATS.map((fmt) => (
                <div key={fmt.format} className="flex gap-3">
                  <FileText className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-accent)]">{fmt.format}</p>
                    <h3 className="mt-1 font-display text-lg font-medium text-[var(--color-navy)]">
                      {fmt.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                      {fmt.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {INCLUDED_GROUPS.map((group) => (
                <div
                  key={group.phase}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-6"
                >
                  <p className="text-xs font-semibold text-[var(--color-accent)]">{group.phase}</p>
                  <h3 className="mt-1 font-display text-lg font-medium text-[var(--color-navy)]">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item.name} className="text-sm">
                        <p className="font-semibold text-[var(--color-navy)]">{item.name}</p>
                        <p className="mt-0.5 text-[var(--color-ink-secondary)]">
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Who it is for / Not for & Boundaries */}
      <section className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-sage)]/45">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                Who this is built for
              </h2>
              <ul className="mt-4 space-y-2.5">
                {WHO_IT_IS_FOR.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-[var(--color-ink-secondary)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                Important limitations &amp; scope
              </h2>
              <ul className="mt-4 space-y-2.5">
                {WHO_IT_IS_NOT_FOR.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-[var(--color-ink-secondary)]">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Free Tools */}
          {relevantTools.length > 0 ? (
            <div className="mt-10">
              <h2 className="font-display text-xl font-medium text-[var(--color-navy)]">
                Related free interactive tools you can try right now
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {relevantTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={tool.route}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-accent)]"
                  >
                    <p className="text-xs font-semibold text-[var(--color-accent)]">{tool.category}</p>
                    <p className="mt-1.5 font-display text-base font-medium text-[var(--color-navy)]">
                      {tool.title}
                    </p>
                    <p className="mt-1 text-xs text-[var(--color-ink-secondary)]">
                      {tool.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Product FAQs */}
      <section className="bg-[var(--color-canvas)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-medium text-[var(--color-navy)]">
            Product Questions &amp; Answers
          </h2>
          <dl className="mt-6 grid gap-6 md:grid-cols-2">
            {productFaqs.map((faq) => (
              <div
                key={faq.id}
                className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-5"
              >
                <dt className="font-semibold text-[var(--color-navy)]">{faq.question}</dt>
                <dd className="mt-2 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
