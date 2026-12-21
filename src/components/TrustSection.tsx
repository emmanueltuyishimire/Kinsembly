const TRUST_POINTS = [
  {
    title: "Practical, ready-to-use formats",
    body: "Fill in PDF worksheets digitally or print them, and edit communication scripts in standard word processors.",
  },
  {
    title: "Built for real family situations",
    body: "Addresses unequal responsibility, invisible administrative work, vague offers, and missed follow-through.",
  },
  {
    title: "No sibling buy-in required",
    body: "Tier 1 works entirely on your own — no shared app downloads or family agreement needed to begin.",
  },
  {
    title: "No promise siblings will cooperate",
    body: "No tool can force unwilling relatives to contribute; the focus stays on practical steps within your control.",
  },
  {
    title: "Transparent, educational scope",
    body: "No fake reviews or inflated claims — strictly educational and organizational tools, not medical or legal advice.",
  },
];

export function TrustSection() {
  return (
    <section
      aria-label="Product principles and reassurance"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {TRUST_POINTS.map((point) => (
            <div
              key={point.title}
              className="border-t border-[var(--color-border)] pt-4"
            >
              <h3 className="text-sm font-semibold text-[var(--color-navy)]">
                {point.title}
              </h3>
              <p className="mt-1.5 text-xs leading-[1.6] text-[var(--color-ink-secondary)]">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
