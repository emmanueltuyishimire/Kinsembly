import { ArrowRight, Check, CircleDashed, Clock, Minus } from "lucide-react";
import {
  isTierCheckoutConfigured,
  type TierId,
} from "../config/siteConfig";
import {
  COMPARISON_OVERVIEW_ROWS,
  COMPARISON_ROWS,
  PRICING_TIERS,
  type ComparisonStatus,
} from "../data/landingContent";
import { Link } from "../router/Router";
import { CheckoutButton } from "./CheckoutButton";
import { SafeImage } from "./SafeImage";
import { trackEvent } from "../utils/analytics";

interface PricingSectionProps {
  onPlaceholderCheckout: (tier: TierId) => void;
  onOpenRefund?: () => void;
}

function StatusCell({
  status,
  compact = false,
}: {
  status: ComparisonStatus;
  compact?: boolean;
}) {
  if (status === "Included") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium text-[var(--color-accent)] ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Included</span>
      </span>
    );
  }

  if (status === "Planned") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium text-[var(--color-warn-ink)] ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Planned</span>
      </span>
    );
  }

  if (status === "To be refined") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium text-[var(--color-ink-secondary)] ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        <CircleDashed className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>To be refined</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[var(--color-ink-muted)] ${
        compact ? "text-xs" : "text-sm"
      }`}
    >
      <Minus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Not included</span>
    </span>
  );
}

export function PricingSection({
  onPlaceholderCheckout,
  onOpenRefund,
}: PricingSectionProps) {
  const anyUnconfigured =
    !isTierCheckoutConfigured(1) ||
    !isTierCheckoutConfigured(2) ||
    !isTierCheckoutConfigured(3);

  return (
    <section
      id="pricing"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent)]">
            PRODUCT SHOWCASE
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-medium leading-[1.13] tracking-tight text-[var(--color-navy)]">
            Find the support that matches what you need right now.
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.68] text-[var(--color-ink-secondary)]">
            From understanding your workload to coordinating responsibilities
            across your family, choose the level of support that fits your
            situation.
          </p>
        </div>

        {/* Three Tangible Digital Product Showcase Cards */}
        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-3 lg:gap-7">
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.popular);

            return (
              <article
                key={tier.id}
                className={`relative flex flex-col overflow-hidden rounded-xl border transition-shadow duration-200 ${
                  isPopular
                    ? "border-[var(--color-navy)] bg-[var(--color-surface)] shadow-editorial-elevated ring-1 ring-[var(--color-navy)]/15 lg:-my-3"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] shadow-editorial"
                }`}
              >
                {/* Tangible 3D Studio Bundle Mockup with clean editorial label */}
                <div className="relative overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-cream)]">
                  <SafeImage
                    src={tier.bundleImage}
                    alt={tier.bundleAlt}
                    fallbackLabel={`${tier.name} — Illustrative mockup`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {/* Scrim and crisp miniature cover caption */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111d2c]/78 via-[#111d2c]/32 to-transparent px-4 pb-3 pt-10"
                  >
                    <p className="text-[11px] font-medium text-white/85">
                      Illustrative mockup
                    </p>
                    <p className="text-xs font-semibold text-white">
                      {tier.bundleContentsNote}
                    </p>
                  </div>

                  {isPopular ? (
                    <span className="absolute right-3 top-3 rounded-sm bg-[var(--color-navy)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.1em] text-white shadow-sm">
                      MOST POPULAR
                    </span>
                  ) : null}
                </div>

                {/* Card Copy & Action */}
                <div
                  className={`flex flex-1 flex-col p-6 sm:p-7 ${
                    isPopular ? "bg-[var(--color-surface-sage)]/30" : ""
                  }`}
                >
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[var(--color-accent)]">
                    {tier.coreOutcome}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[var(--color-navy)] sm:text-[1.35rem]">
                    {tier.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                    {tier.tierLabel} · {tier.seoSubtitle}
                  </p>

                  <div className="mt-4 flex items-baseline gap-2 border-b border-[var(--color-border-subtle)] pb-4">
                    <span className="font-display text-3xl font-medium tracking-tight text-[var(--color-navy)] tabular-nums sm:text-[2.2rem]">
                      {tier.price}
                    </span>
                    <span className="text-xs font-medium text-[var(--color-ink-muted)]">
                      {tier.currencyNote} · One-time
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-[1.65] text-[var(--color-ink-secondary)]">
                    {tier.description}
                  </p>

                  <p className="mt-3 rounded-md bg-[var(--color-canvas)] px-3 py-2 text-xs text-[var(--color-navy)]">
                    <span className="font-semibold">Best for:</span>{" "}
                    {tier.intendedCustomer}
                  </p>

                  <div className="mt-5 flex-1">
                    <p className="text-xs font-semibold text-[var(--color-navy)]">
                      {tier.highlightsHeading}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                            aria-hidden="true"
                          />
                          <span className="leading-[1.45] text-[var(--color-ink-secondary)]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-1 space-y-2.5">
                    <p
                      className={`text-center text-[11px] font-medium ${
                        tier.isAvailableConcept
                          ? "text-[var(--color-accent)]"
                          : "text-[var(--color-warn-ink)]"
                      }`}
                    >
                      {tier.availabilityLabel}
                    </p>
                    {tier.isAvailableConcept ? (
                      <CheckoutButton
                        tier={tier.id}
                        label={tier.ctaLabel}
                        onPlaceholderClick={onPlaceholderCheckout}
                        variant="primary"
                        allowWrap
                        className="w-full"
                      />
                    ) : (
                      <Link
                        to={`/products/${tier.slug}`}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-navy)] transition-colors duration-150 hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]/50"
                      >
                        <span>{tier.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    )}
                    <div className="text-center">
                      <Link
                        to={`/products/${tier.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-ink-secondary)] underline underline-offset-2 hover:text-[var(--color-navy)]"
                      >
                        View product details &amp; included files
                      </Link>
                    </div>
                    <p className="pt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                      {tier.footnote}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <a
            href="#compare"
            onClick={() =>
              trackEvent("comparison_interaction", {
                label: "Compare the Three Kits",
                destination: "#compare",
              })
            }
            className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-sage)]"
          >
            Compare the Three Kits
          </a>
          <p className="mx-auto max-w-3xl text-xs leading-relaxed text-[var(--color-ink-secondary)]">
            Tier 2 and Tier 3 represent product concepts currently in
            development; final contents are still being refined.{" "}
            {anyUnconfigured
              ? "Unconfigured Polar checkout links display a setup notice rather than collecting payment. Purchase buttons are withheld on planned Tiers 2 and 3 until deliverables are finalized."
              : "Tier 1 opens its dedicated Polar checkout page. Purchase buttons are withheld on planned Tiers 2 and 3 until deliverables are finalized."}{" "}
            See our{" "}
            {onOpenRefund ? (
              <button
                type="button"
                onClick={onOpenRefund}
                className="font-medium text-[var(--color-navy)] underline underline-offset-2 hover:text-[var(--color-accent)] cursor-pointer"
              >
                Refund Policy
              </button>
            ) : (
              <Link
                to="/terms#refund-policy"
                className="font-medium text-[var(--color-navy)] underline underline-offset-2 hover:text-[var(--color-accent)]"
              >
                Terms &amp; Refund Policy
              </Link>
            )}{" "}
            for digital purchase terms.
          </p>
        </div>

        {/* Three-Tier Comparison Section */}
        <div
          id="compare"
          className="mt-20 border-t border-[var(--color-border)] pt-16"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-accent)]">
                SIDE-BY-SIDE COMPARISON
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium leading-snug text-[var(--color-navy)]">
                Not sure which kit is right for you?
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--color-ink-secondary)]">
              <StatusCell status="Included" compact />
              <StatusCell status="To be refined" compact />
              <StatusCell status="Planned" compact />
              <StatusCell status="Not included" compact />
            </div>
          </div>

          {/* Desktop & Tablet Table */}
          <div className="mt-8 hidden overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-editorial md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-cream)]/65">
                  <th
                    scope="col"
                    className="w-[36%] px-5 py-4 text-sm font-semibold text-[var(--color-navy)]"
                  >
                    Feature or stage
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 text-sm font-semibold text-[var(--color-navy)]"
                  >
                    <span className="block">Starter Kit</span>
                    <span className="mt-0.5 block text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
                      Tier 1 · $29.99 USD
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="bg-[var(--color-surface-sage)] px-4 py-4 text-sm font-semibold text-[var(--color-navy)]"
                  >
                    <span className="block">Coordination System</span>
                    <span className="mt-0.5 block text-xs font-semibold text-[var(--color-accent)] tabular-nums">
                      Tier 2 · $49.99 · Most Popular
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 text-sm font-semibold text-[var(--color-navy)]"
                  >
                    <span className="block">Complete System</span>
                    <span className="mt-0.5 block text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
                      Tier 3 · $99.99 USD (Provisional)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)]">
                {COMPARISON_OVERVIEW_ROWS.map((row) => (
                  <tr key={row.label} className="bg-[var(--color-canvas)]/55">
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-sm font-semibold text-[var(--color-navy)]"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 text-sm text-[var(--color-ink-secondary)]">
                      {row.tier1}
                    </td>
                    <td className="bg-[var(--color-surface-sage)]/55 px-4 py-3.5 text-sm font-medium text-[var(--color-navy)]">
                      {row.tier2}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[var(--color-ink-secondary)]">
                      {row.tier3}
                    </td>
                  </tr>
                ))}
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-sm font-normal text-[var(--color-navy)]"
                    >
                      {row.capability}
                    </th>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusCell status={row.tier1} />
                    </td>
                    <td className="bg-[var(--color-surface-sage)]/30 px-4 py-3.5 whitespace-nowrap">
                      <StatusCell status={row.tier2} />
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusCell status={row.tier3} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards */}
          <div className="mt-6 space-y-3 md:hidden">
            {COMPARISON_OVERVIEW_ROWS.map((row) => (
              <div
                key={row.label}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-cream)]/50 p-4"
              >
                <p className="text-sm font-semibold text-[var(--color-navy)]">
                  {row.label}
                </p>
                <dl className="mt-2.5 space-y-1.5 border-t border-[var(--color-border-subtle)] pt-2.5 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-[var(--color-ink-muted)]">Tier 1 ($29.99)</dt>
                    <dd className="text-right font-medium text-[var(--color-navy)]">
                      {row.tier1}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 rounded bg-[var(--color-surface-sage)] px-2 py-1">
                    <dt className="font-semibold text-[var(--color-accent)]">
                      Tier 2 ($49.99)
                    </dt>
                    <dd className="text-right font-semibold text-[var(--color-navy)]">
                      {row.tier2}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-[var(--color-ink-muted)]">Tier 3 ($99.99 provisional)</dt>
                    <dd className="text-right font-medium text-[var(--color-navy)]">
                      {row.tier3}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}

            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.capability}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
              >
                <p className="text-sm font-medium text-[var(--color-navy)]">
                  {row.capability}
                </p>
                <dl className="mt-3 space-y-2 border-t border-[var(--color-border-subtle)] pt-3">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
                      Tier 1 ($29.99)
                    </dt>
                    <dd className="shrink-0">
                      <StatusCell status={row.tier1} compact />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded bg-[var(--color-surface-sage)] px-2 py-1">
                    <dt className="text-xs font-semibold text-[var(--color-accent)] tabular-nums">
                      Tier 2 ($49.99)
                    </dt>
                    <dd className="shrink-0">
                      <StatusCell status={row.tier2} compact />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-xs font-medium text-[var(--color-ink-muted)] tabular-nums">
                      Tier 3 ($99.99)
                    </dt>
                    <dd className="shrink-0">
                      <StatusCell status={row.tier3} compact />
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[var(--color-ink-muted)]">
            <strong className="font-semibold text-[var(--color-ink-secondary)]">
              Development-stage note:
            </strong>{" "}
            Labels marked &ldquo;Planned&rdquo; and &ldquo;To be refined&rdquo;
            indicate intended scope still in development — not completed
            deliverables currently available for download. All resources are
            educational and organizational, not medical, legal, financial, tax,
            or government benefit advice.
          </p>
        </div>
      </div>
    </section>
  );
}
